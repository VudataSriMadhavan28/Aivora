import Link from "next/link";
import { Bot } from "lucide-react";

type EmployeeCardProps = {
  id: string;
  name: string;
  role: string;
  model: string;
  status: "Active" | "Paused";
};

export default function EmployeeCard({
  id,
  name,
  role,
  model,
  status,
}: EmployeeCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-indigo-100 p-3">
          <Bot className="h-7 w-7 text-indigo-600" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-900">
            {name}
          </h3>

          <p className="text-sm text-slate-500">
            {role}
          </p>
        </div>
      </div>

      {/* Model & Status */}
      <div className="mt-6 flex items-center justify-between">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
          {model}
        </span>

        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${
            status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {status}
        </span>
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-slate-400">
          AI Employee
        </p>

        <Link
          href={`/dashboard/employees/${id}`}
          className="font-medium text-indigo-600 transition hover:text-indigo-800 hover:underline"
        >
          Manage →
        </Link>
      </div>
    </div>
  );
}