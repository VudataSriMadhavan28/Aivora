import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import SkillsGrid from "@/components/dashboard/employees/skills/SkillsGrid";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function SkillsPage({
  params,
}: Props) {
  const { id } = await params;

  const employee = await prisma.employee.findUnique({
    where: {
      id,
    },
  });

  if (!employee) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">
          ⭐ Skills
        </h1>

        <p className="mt-2 text-slate-500">
          Choose what <span className="font-semibold">{employee.name}</span> should do.
        </p>
      </div>

      {/* Employee Info */}
      <div className="rounded-2xl border bg-white p-8 shadow-sm">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            {employee.name}
          </h2>

          <p className="text-slate-500">
            {employee.role}
          </p>
        </div>

        <SkillsGrid employeeId={employee.id} />
      </div>
    </div>
  );
}