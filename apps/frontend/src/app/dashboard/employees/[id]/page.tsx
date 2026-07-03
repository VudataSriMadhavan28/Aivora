import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import DeleteEmployeeButton from "@/components/dashboard/employees/DeleteEmployeeButton";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EmployeeDetailsPage({ params }: Props) {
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
    <div className="mx-auto max-w-4xl">
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-bold">{employee.name}</h1>

        <p className="mt-2 text-gray-500">{employee.role}</p>

        <div className="mt-8 space-y-4">
          <div>
            <span className="font-semibold">AI Model:</span> {employee.model}
          </div>

          <div>
            <span className="font-semibold">Status:</span> {employee.status}
          </div>

          <div>
            <span className="font-semibold">Created:</span>{" "}
            {employee.createdAt.toLocaleDateString()}
          </div>
        </div>

        <div className="mt-10 flex gap-4">
          <Link
            href={`/dashboard/employees/${employee.id}/edit`}
            className="rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
          >
            Edit
          </Link>

          <DeleteEmployeeButton id={employee.id} />

          <Link
            href="/dashboard/employees"
            className="rounded-xl border px-5 py-3"
          >
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}