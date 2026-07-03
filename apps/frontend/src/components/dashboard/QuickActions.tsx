import { Plus, Bot, Workflow } from "lucide-react";

const actions = [
  {
    title: "Create AI Employee",
    icon: Bot,
  },
  {
    title: "New Workflow",
    icon: Workflow,
  },
  {
    title: "Add Integration",
    icon: Plus,
  },
];

export default function QuickActions() {
  return (
    <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold">Quick Actions</h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              className="flex items-center gap-3 rounded-xl border p-5 transition hover:border-indigo-500 hover:bg-indigo-50"
            >
              <Icon className="text-indigo-600" />
              <span>{action.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}