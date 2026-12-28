import OpenAI from "openai";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import systemPrompt_1 from "./prompt.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Chat route
app.post("/chat", async (req, res) => {
  try {
    const { messages, systemPrompt } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt || systemPrompt_1 },
        ...messages,
      ],
    });

    res.json({ reply: completion.choices[0].message });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error connecting to OpenAI API");
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
