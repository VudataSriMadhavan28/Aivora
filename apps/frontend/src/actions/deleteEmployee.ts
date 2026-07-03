"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function deleteEmployee(id: string) {
  await prisma.employee.delete({
    where: {
      id,
    },
  });

  revalidatePath("/dashboard/employees");
}