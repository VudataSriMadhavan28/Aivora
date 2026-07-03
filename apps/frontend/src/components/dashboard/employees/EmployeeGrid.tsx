import { prisma } from "@/lib/prisma";
import EmployeeCard from "./EmployeeCard";

export default async function EmployeeGrid() {
  const employees = await prisma.employee.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          id={employee.id}
          name={employee.name}
          role={employee.role}
          model={employee.model}
          status={employee.status as "Active" | "Paused"}
        />
      ))}
    </div>
  );
}