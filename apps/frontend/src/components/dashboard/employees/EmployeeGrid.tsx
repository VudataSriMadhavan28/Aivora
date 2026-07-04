import { prisma } from "@/lib/prisma";
import EmployeeCard from "./EmployeeCard";

type Props = {
  search?: string;
};

export default async function EmployeeGrid({ search = "" }: Props) {
  const employees = await prisma.employee.findMany({
    where: search
      ? {
          OR: [
            {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              role: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              model: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : undefined,

    orderBy: {
      createdAt: "desc",
    },
  });

  if (employees.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-10 text-center">
        <h3 className="text-xl font-semibold">No AI Employees Found</h3>
        <p className="mt-2 text-muted-foreground">
          Try a different search or create a new AI employee.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {employees.map((employee) => (
        <EmployeeCard key={employee.id} {...employee} />
      ))}
    </div>
  );
}