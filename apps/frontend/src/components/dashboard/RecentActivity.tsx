import { CheckCircle2 } from "lucide-react";

const activities = [
  "Sales AI responded to 42 customers",
  "Marketing AI created a campaign",
  "Support AI resolved 18 tickets",
  "HR AI screened 25 resumes",
];

export default function RecentActivity() {
  return (
    <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold">
        Recent Activity
      </h2>

      <div className="mt-6 space-y-4">
        {activities.map((activity) => (
          <div
            key={activity}
            className="flex items-center gap-3 rounded-xl border p-4"
          >
            <CheckCircle2 className="text-green-500" />
            <span>{activity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}