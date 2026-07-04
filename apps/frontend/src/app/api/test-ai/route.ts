import { NextResponse } from "next/server";
import { generateGeminiResponse } from "@/ai/providers/gemini";

export async function GET() {
  const reply = await generateGeminiResponse({
    systemPrompt: "You are a friendly AI assistant.",
    userMessage: "Introduce yourself in one sentence.",
    temperature: 0.7,
  });

  return NextResponse.json({
    reply,
  });
}