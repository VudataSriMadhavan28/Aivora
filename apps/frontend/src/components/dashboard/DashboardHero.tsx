import { Bot, Plus, Sparkles } from "lucide-react";
import Link from "next/link";

export default function DashboardHero() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-10 text-white shadow-xl">

      <div className="absolute right-0 top-0 opacity-10">
        <Bot size={260} />
      </div>

      <div className="relative z-10 max-w-3xl">

        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
          <Sparkles size={18} />
          <span className="text-sm font-medium">
            Welcome to Aivora
          </span>
        </div>

        <h1 className="text-5xl font-bold leading-tight">
          Build your AI Workforce
        </h1>

        <p className="mt-5 max-w-2xl text-lg text-indigo-100">
          Manage AI employees, generate emails, quotations,
          reports and automate business workflows from a
          single intelligent dashboard.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">

          <Link
            href="/dashboard/employees/new"
            className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:scale-105"
          >
            <Plus size={20} />
            Create AI Employee
          </Link>

          <Link
            href="/dashboard/employees"
            className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold backdrop-blur-sm transition hover:bg-white/20"
          >
            View Employees
          </Link>

        </div>

      </div>

    </div>
  );
}