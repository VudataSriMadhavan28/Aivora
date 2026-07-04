import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import BrainForm from "@/components/dashboard/employees/BrainForm";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BrainPage({ params }: Props) {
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
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">🧠 AI Brain</h1>

        <p className="mt-2 text-muted-foreground">
          Configure how this AI employee thinks and behaves.
        </p>
      </div>

      {/* Employee Info */}
      <div className="rounded-2xl border bg-white p-8 shadow-sm">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">{employee.name}</h2>

          <p className="text-slate-500">{employee.role}</p>
        </div>

        {/* Brain Configuration Form */}
        <BrainForm employee={employee} />
      </div>
    </div>
  );
}