"use server";

import { prisma } from "@/lib/prisma";
import { generateGeminiResponse } from "@/ai/providers/gemini";

type SendMessageInput = {
  employeeId: string;
  message: string;
};

const modelMap: Record<string, string> = {
  // Display names
  "Gemini 2.5 Flash": "gemini-2.5-flash",
  "Gemini 2.5 Pro": "gemini-2.5-pro",

  // API model IDs
  "gemini-2.5-flash": "gemini-2.5-flash",
  "gemini-2.5-pro": "gemini-2.5-pro",
};

export async function sendMessage({
  employeeId,
  message,
}: SendMessageInput) {
  const employee = await prisma.employee.findUnique({
    where: {
      id: employeeId,
    },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  const model =
    modelMap[employee.model.trim()] ?? "gemini-2.5-flash";

  const reply = await generateGeminiResponse({
    model,
    systemPrompt:
      employee.systemPrompt ??
      "You are a helpful AI assistant.",
    userMessage: message,
    temperature: employee.temperature ?? 0.7,
  });

  return reply;
}