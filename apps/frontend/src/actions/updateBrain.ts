"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

type UpdateBrainInput = {
  id: string;
  model: string;
  systemPrompt: string;
  temperature: number;
  memoryEnabled: boolean;
};

export async function updateBrain(data: UpdateBrainInput) {
  await prisma.employee.update({
    where: {
      id: data.id,
    },
    data: {
      model: data.model,
      systemPrompt: data.systemPrompt,
      temperature: data.temperature,
      memoryEnabled: data.memoryEnabled,
    },
  });

  revalidatePath(`/dashboard/employees/${data.id}/brain`);
}