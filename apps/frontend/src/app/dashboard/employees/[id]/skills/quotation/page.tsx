import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

import AIHeader from "@/components/ai/AIHeader";
import QuotationForm from "@/components/dashboard/employees/skills/quotation/QuotationForm";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function QuotationPage({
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
        title="📑 Quotation Generator"
        description={`Generate professional quotations using ${employee.name}.`}
      />

      <QuotationForm model={employee.model} />

    </div>
  );
}