"use server";

import { prisma } from "@/lib/prisma";

type SaveMessageInput = {
  conversationId: string;
  role: "user" | "assistant";
  content: string;
};

export async function saveMessage({
  conversationId,
  role,
  content,
}: SaveMessageInput) {
  const message = await prisma.message.create({
    data: {
      conversationId,
      role,
      content,
    },
  });

  return message;
}