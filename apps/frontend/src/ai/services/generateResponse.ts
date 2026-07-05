import { generateGeminiResponse } from "@/ai/providers/gemini";
import { ChatMessage } from "@/types/chat";

type GenerateResponseParams = {
  model: string;
  systemPrompt: string;
  messages: ChatMessage[];
  temperature?: number;
};

const modelMap: Record<string, string> = {
  "Gemini 2.5 Flash": "gemini-2.5-flash",
  "Gemini 2.5 Pro": "gemini-2.5-pro",

  "gemini-2.5-flash": "gemini-2.5-flash",
  "gemini-2.5-pro": "gemini-2.5-pro",
};

export async function generateResponse({
  model,
  systemPrompt,
  messages,
  temperature = 0.7,
}: GenerateResponseParams) {
  const actualModel =
    modelMap[model.trim()] ?? "gemini-2.5-flash";

  return generateGeminiResponse({
    model: actualModel,
    systemPrompt,
    messages,
    temperature,
  });
}