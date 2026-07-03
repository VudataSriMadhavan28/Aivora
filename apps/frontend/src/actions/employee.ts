"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createEmployee(formData: FormData) {
  const name = formData.get("name") as string;
  const role = formData.get("role") as string;
  const model = formData.get("model") as string;

  if (!name || !role || !model) {
    throw new Error("All fields are required.");
  }

  await prisma.employee.create({
    data: {
      name,
      role,
      model,
      status: "Active",
    },
  });

  revalidatePath("/dashboard/employees");
}