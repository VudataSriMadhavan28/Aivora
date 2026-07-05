"use server";

import { prisma } from "@/lib/prisma";

export async function getConversation(employeeId: string) {
  const conversation = await prisma.conversation.findFirst({
    where: {
      employeeId,
    },
    include: {
      messages: {
        orderBy: {
          createdAt: "asc",
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return conversation;
}