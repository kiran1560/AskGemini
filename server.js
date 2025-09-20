import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import dotenv from "dotenv";

const app = express();
app.use(cors());
app.use(express.json());
dotenv.config();

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.resolve("index.html"));
});

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY, });

app.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: question,
    });
    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () =>
  console.log("Server running on http://localhost:5000")
);
