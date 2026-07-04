import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

type GenerateResponseParams = {
  systemPrompt: string;
  userMessage: string;
  temperature: number;
};

export async function generateGeminiResponse({
  systemPrompt,
  userMessage,
  temperature,
}: GenerateResponseParams) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `${systemPrompt}

User: ${userMessage}`,
    config: {
      temperature,
    },
  });

  return response.text ?? "Sorry, I couldn't generate a response.";
}