"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

type UpdateEmployeeData = {
  id: string;
  name: string;
  role: string;
  model: string;
  status: string;
};

export async function updateEmployee(data: UpdateEmployeeData) {
  await prisma.employee.update({
    where: {
      id: data.id,
    },
    data: {
      name: data.name,
      role: data.role,
      model: data.model,
      status: data.status,
    },
  });

  revalidatePath("/dashboard/employees");
  revalidatePath(`/dashboard/employees/${data.id}`);
}