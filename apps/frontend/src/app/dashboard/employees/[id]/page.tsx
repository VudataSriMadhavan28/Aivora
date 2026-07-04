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
      <div className="rounded-2xl border bg-white p-8 shadow-sm">
        {/* Header */}
        <h1 className="text-4xl font-bold">{employee.name}</h1>

        <p className="mt-2 text-lg text-slate-500">
          {employee.role}
        </p>

        {/* Employee Info */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-5">
            <h3 className="text-sm font-medium text-slate-500">
              AI Model
            </h3>

            <p className="mt-2 text-xl font-semibold">
              {employee.model}
            </p>
          </div>

          <div className="rounded-xl border p-5">
            <h3 className="text-sm font-medium text-slate-500">
              Status
            </h3>

            <span
              className={`mt-2 inline-block rounded-full px-4 py-2 text-sm font-medium ${
                employee.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {employee.status}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href={`/dashboard/employees/${employee.id}/brain`}
            className="rounded-xl bg-violet-600 px-5 py-3 text-white transition hover:bg-violet-700"
          >
            🧠 AI Brain
          </Link>

          <Link
            href={`/dashboard/employees/${employee.id}/chat`}
            className="rounded-xl bg-emerald-600 px-5 py-3 text-white transition hover:bg-emerald-700"
          >
            💬 Chat
          </Link>

          <Link
            href={`/dashboard/employees/${employee.id}/edit`}
            className="rounded-xl bg-indigo-600 px-5 py-3 text-white transition hover:bg-indigo-700"
          >
            ✏️ Edit
          </Link>

          <DeleteEmployeeButton id={employee.id} />

          <Link
            href="/dashboard/employees"
            className="rounded-xl border border-slate-300 px-5 py-3 transition hover:bg-slate-100"
          >
            ⬅ Back
          </Link>
        </div>
      </div>
    </div>
  );
}