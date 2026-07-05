"use server";

import { prisma } from "@/lib/prisma";
import { generateResponse } from "@/ai/services/generateResponse";
import { createConversation } from "./chat/createConversation";
import { saveMessage } from "./chat/saveMessage";
import { getConversation } from "./chat/getConversation";
import { ChatMessage } from "@/types/chat";

type SendMessageInput = {
  employeeId: string;
  message: string;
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

  // Create or get conversation
  const conversation = await createConversation(employeeId);

  // Save user message
  await saveMessage({
    conversationId: conversation.id,
    role: "user",
    content: message,
  });

  // Get latest conversation including all previous messages
  const latestConversation = await getConversation(employeeId);

  const messages: ChatMessage[] =
    latestConversation?.messages.map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    })) ?? [];

  // Generate AI response
  const reply = await generateResponse({
    model: employee.model,
    systemPrompt:
      employee.systemPrompt ??
      "You are a helpful AI assistant.",
    messages,
    temperature: employee.temperature ?? 0.7,
  });

  // Save AI response
  await saveMessage({
    conversationId: conversation.id,
    role: "assistant",
    content: reply,
  });

  return reply;
}