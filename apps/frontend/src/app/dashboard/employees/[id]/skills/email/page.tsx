import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

import AIHeader from "@/components/ai/AIHeader";
import EmailForm from "@/components/dashboard/employees/skills/email/EmailForm";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EmailPage({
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
        title="📧 Email Writer"
        description={`Generate professional business emails using ${employee.name}.`}
      />

      <EmailForm model={employee.model} />
    </div>
  );
}