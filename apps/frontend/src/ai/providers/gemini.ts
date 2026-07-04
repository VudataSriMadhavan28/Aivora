import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

type GenerateResponseParams = {
  model: string;
  systemPrompt: string;
  userMessage: string;
  temperature: number;
};

export async function generateGeminiResponse({
  model,
  systemPrompt,
  userMessage,
  temperature,
}: GenerateResponseParams) {
  const response = await ai.models.generateContent({
    model: model.trim().toLowerCase(),
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `${systemPrompt}

User: ${userMessage}`,
          },
        ],
      },
    ],
    config: {
      temperature,
    },
  });

  return response.text ?? "No response.";
}