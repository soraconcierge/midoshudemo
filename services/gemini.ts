
import { GoogleGenAI } from "@google/genai";

// Always initialize the client with process.env.API_KEY directly.
// The SDK requires an object with a named 'apiKey' parameter.
export const getGeminiResponse = async (prompt: string, onChunk: (text: string) => void) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "あなたはミドシーコインという次世代サービスの公式アシスタントです。親切で、洗練された口調で回答してください。日本語で対応してください。",
        temperature: 0.7,
      }
    });

    let fullText = "";
    for await (const chunk of responseStream) {
      // Use the .text property directly (not a method) to access generated content.
      const text = chunk.text || "";
      fullText += text;
      onChunk(fullText);
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    onChunk("エラーが発生しました。しばらくしてから再度お試しください。");
  }
};
