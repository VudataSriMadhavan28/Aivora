"use server";

import { prisma } from "@/lib/prisma";

export async function createConversation(employeeId: string) {
  // Check if a conversation already exists
  const existingConversation = await prisma.conversation.findFirst({
    where: {
      employeeId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (existingConversation) {
    return existingConversation;
  }

  // Create a new conversation
  const conversation = await prisma.conversation.create({
    data: {
      employeeId,
    },
  });

  return conversation;
}