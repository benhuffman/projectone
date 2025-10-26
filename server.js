import 'dotenv/config';
import express from "express";
import fetch from "node-fetch";

const KEY = process.env.API_KEY;
const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/api/stream", async (req, res) => {
  console.log("/api/stream hit");

  const r = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + KEY,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    }
  );

  if (!r.ok) {
    console.error("Gemini request failed:", await r.text());
    res.status(r.status).end();
    return;
  }

  // 🧠 Read the full response at once
  const text = await r.text();
  console.log("Full Gemini response:\n", text);

  // send it back to the browser
  res.setHeader("Content-Type", "application/json");
  res.end(text);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));