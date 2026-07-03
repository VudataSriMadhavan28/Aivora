import { Bot } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed bg-white p-16 text-center">
      <Bot className="mx-auto h-16 w-16 text-indigo-500" />

      <h2 className="mt-6 text-2xl font-bold">
        No AI Employees Yet
      </h2>

      <p className="mt-3 text-gray-500">
        Create your first AI employee to automate your business.
      </p>
    </div>
  );
}