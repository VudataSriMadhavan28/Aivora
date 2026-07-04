import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import EmployeeForm from "@/components/dashboard/employees/EmployeeForm";
import { updateEmployee } from "@/actions/updateEmployee";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditEmployeePage({ params }: Props) {
  const { id } = await params;

  const employee = await prisma.employee.findUnique({
    where: {
      id,
    },
  });

  if (!employee) {
    notFound();
  }

  async function handleUpdate(data: {
    id: string;
    name: string;
    role: string;
    model: string;
    status: string;
  }) {
    "use server";

    await updateEmployee(data);

    redirect(`/dashboard/employees/${id}`);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">
        Edit AI Employee
      </h1>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <EmployeeForm
          employee={employee}
          onSubmit={handleUpdate}
        />
      </div>
    </div>
  );
}