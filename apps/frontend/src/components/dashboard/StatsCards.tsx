import { Bot, Workflow, DollarSign } from "lucide-react";

const stats = [
  {
    title: "AI Employees",
    value: "12",
    icon: Bot,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Active Workflows",
    value: "8",
    icon: Workflow,
    color: "bg-violet-100 text-violet-600",
  },
  {
    title: "Monthly Revenue",
    value: "$12.4K",
    icon: DollarSign,
    color: "bg-green-100 text-green-600",
  },
];

export default function StatsCards() {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl bg-white p-6 shadow-sm"
          >
            <div className={`inline-flex rounded-xl p-3 ${item.color}`}>
              <Icon />
            </div>

            <p className="mt-4 text-slate-500">
              {item.title}
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {item.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
}