import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

import AIHeader from "@/components/ai/AIHeader";
import ReportForm from "@/components/dashboard/employees/skills/reports/ReportForm";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ReportsPage({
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
    <div className="mx-auto max-w-5xl space-y-8">

      <AIHeader
        title="📊 Sales Report Generator"
        description={`Generate professional sales reports using ${employee.name}.`}
      />

      <ReportForm model={employee.model} />

    </div>
  );
}