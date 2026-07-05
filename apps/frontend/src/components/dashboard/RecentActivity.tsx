import {
  Mail,
  FileText,
  BarChart3,
  Bot,
} from "lucide-react";

const activities = [
  {
    title: "Email generated",
    time: "2 minutes ago",
    icon: <Mail size={20} />,
  },
  {
    title: "Quotation created",
    time: "8 minutes ago",
    icon: <FileText size={20} />,
  },
  {
    title: "Sales report generated",
    time: "25 minutes ago",
    icon: <BarChart3 size={20} />,
  },
  {
    title: "AI Employee created",
    time: "1 hour ago",
    icon: <Bot size={20} />,
  },
];

export default function RecentActivity() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold">
        🕒 Recent Activity
      </h2>

      <div className="space-y-4">

        {activities.map((activity) => (
          <div
            key={`${activity.title}-${activity.time}`}
            className="flex items-center gap-4 rounded-xl border p-4 transition hover:bg-slate-50"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              {activity.icon}
            </div>

            <div>
              <h3 className="font-semibold">
                {activity.title}
              </h3>

              <p className="text-sm text-slate-500">
                {activity.time}
              </p>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}