import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "@/types/chat";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

type GenerateResponseParams = {
  model: string;
  systemPrompt: string;
  messages: ChatMessage[];
  temperature: number;
};

export async function generateGeminiResponse({
  model,
  systemPrompt,
  messages,
  temperature,
}: GenerateResponseParams) {
  const contents = messages.map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));

  const response = await ai.models.generateContent({
    model,
    contents,
    config: {
      systemInstruction: systemPrompt,
      temperature,
    },
  });

  return response.text ?? "Sorry, I couldn't generate a response.";
}