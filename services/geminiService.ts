
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getSmartHint(levelTitle: string, currentHint: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful and witty game assistant for a logic puzzle game similar to 'Brain Test'. 
      The current level is: "${levelTitle}". 
      The existing hint is: "${currentHint}".
      Provide a slightly more revealing but still cryptic hint to help the player solve it. Keep it under 20 words.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Hint Error:", error);
    return currentHint;
  }
}
