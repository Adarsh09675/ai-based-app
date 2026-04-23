import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const summarizeWithGemini = async (text) => {
  try {
    const model = genAI.getGenerativeModel({ 
      model: process.env.GEMINI_MODEL || "gemini-1.5-flash" 
    });

    const result = await model.generateContent(
      `Summarize the following text in a concise way:\n\n${text}`
    );

    return result.response.text();
  } catch (error) {
    console.error("Gemini error:", error);
    throw error;
  }
};
