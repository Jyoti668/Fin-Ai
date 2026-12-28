import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("GEMINI_API_KEY nahi mili. backend/.env check karein.");
}

const ai = new GoogleGenAI({ apiKey });
const res = await ai.models.generateContent({
  model: "gemini-flash-latest",
  contents: "Sirf 'OK' likho",
});

console.log("Key kaam kar rahi hai:", res.text);