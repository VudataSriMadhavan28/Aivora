"use server";

import { generateResponse } from "@/ai/services/generateResponse";
import { buildEmailPrompt } from "@/ai/prompts/email";
import { ChatMessage } from "@/types/chat";

type GenerateEmailInput = {
  model: string;
  recipient: string;
  subject: string;
  purpose: string;
  tone: string;
  language: string;
};

export async function generateEmail({
  model,
  recipient,
  subject,
  purpose,
  tone,
  language,
}: GenerateEmailInput) {
  const prompt = buildEmailPrompt({
    recipient,
    subject,
    purpose,
    tone,
    language,
  });

  const messages: ChatMessage[] = [
    {
      role: "user",
      content: prompt,
    },
  ];

  const email = await generateResponse({
    model,
    systemPrompt:
      "You are an expert business email writing assistant. Return only the email content without any explanations.",
    messages,
    temperature: 0.7,
  });

  return email;
}