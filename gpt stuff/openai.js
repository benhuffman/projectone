import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const completion = await openai.chat.completions.create({
  model: "gpt-4.1",
  messages: [
    { role: "system", content: "You are a concise assistant." },
    { role: "user", content: "Explain how airplanes fly in one sentence." }
  ],
});

console.log(completion.choices[0].message.content);

let fullResponse = "";

for await (const chunk of stream) {
  const content = chunk.choices[0]?.delta?.content;
  if (content) {
    process.stdout.write(content);
    fullResponse += content;
  }
}

console.log("\nFull response:", fullResponse);