import {
  Bot,
  Headset,
  Calendar,
  TrendingUp,
} from "lucide-react";

const agents = [
  {
    title: "AI Sales Agent",
    value: "247 Leads Today",
    icon: Bot,
  },
  {
    title: "Support Agent",
    value: "98% Response Rate",
    icon: Headset,
  },
  {
    title: "AI Scheduler",
    value: "31 Meetings Booked",
    icon: Calendar,
  },
  {
    title: "Analytics",
    value: "+38% Revenue",
    icon: TrendingUp,
  },
];

export default function AIAgentPreview() {
  return (
    <div className="space-y-4">
      {agents.map((agent) => {
        const Icon = agent.icon;

        return (
          <div
            key={agent.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-indigo-100 p-3">
                <Icon className="h-6 w-6 text-indigo-600" />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  {agent.title}
                </h3>

                <p className="text-sm text-slate-500">
                  {agent.value}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}