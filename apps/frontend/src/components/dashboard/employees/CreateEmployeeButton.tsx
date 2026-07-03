import Link from "next/link";
import { Plus } from "lucide-react";

export default function CreateEmployeeButton() {
  return (
    <Link
      href="/dashboard/employees/new"
      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
    >
      <Plus size={18} />
      Create Employee
    </Link>
  );
}