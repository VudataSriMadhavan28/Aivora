import {
  Bot,
  Workflow,
  DollarSign,
  Activity,
} from "lucide-react";

const stats = [
  {
    title: "AI Employees",
    value: "12",
    icon: Bot,
    color: "text-indigo-600",
    bg: "bg-indigo-100",
  },
  {
    title: "Workflows",
    value: "8",
    icon: Workflow,
    color: "text-violet-600",
    bg: "bg-violet-100",
  },
  {
    title: "Revenue",
    value: "$12.4K",
    icon: DollarSign,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    title: "Tasks Today",
    value: "438",
    icon: Activity,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
];

export default function StatsCards() {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className={`inline-flex rounded-xl p-3 ${item.bg}`}>
              <Icon className={item.color} />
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