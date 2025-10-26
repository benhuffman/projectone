import express from "express";
import OpenAI from "openai";
import 'dotenv/config'; // ESM style
import cors from "cors";


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve files from /public

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });



// Basic in-memory chat store per session (not production-safe)
const sessions = {};

app.post("/api/chat", async (req, res) => {
  const { sessionId, message } = req.body;

  if (!sessionId) {
    res.status(400).send("Missing sessionId");
    return;
  }

  // Initialize session memory if it doesn't exist
  if (!sessions[sessionId]) {
    sessions[sessionId] = [
      { role: "system", content: "You are a concise, helpful assistant." }
    ];
  }

  // Add the new user message
  sessions[sessionId].push({ role: "user", content: message });

  // Set up Server-Sent Events (SSE)
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  try {
    // Stream OpenAI’s response
    const stream = await openai.chat.completions.stream({
      model: "gpt-4.1-mini",
      messages: sessions[sessionId],
    });

    let assistantReply = "";

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        assistantReply += content;
        res.write(`data: ${content}\n\n`);
      }
    }

    // Save assistant's reply to the session
    sessions[sessionId].push({ role: "assistant", content: assistantReply });

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (err) {
    console.error("Error:", err);
    res.write(`data: [ERROR]\n\n`);
    res.end();
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));