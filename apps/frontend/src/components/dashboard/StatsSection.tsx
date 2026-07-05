import {
  Bot,
  Mail,
  FileText,
  BarChart3,
} from "lucide-react";

import StatsCard from "./StatsCard";

export default function StatsSection() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <StatsCard
        title="AI Employees"
        value={12}
        subtitle="+2 this month"
        icon={<Bot size={30} />}
      />

      <StatsCard
        title="Emails Generated"
        value={248}
        subtitle="+18 today"
        icon={<Mail size={30} />}
      />

      <StatsCard
        title="Quotations"
        value={86}
        subtitle="+6 today"
        icon={<FileText size={30} />}
      />

      <StatsCard
        title="Sales Reports"
        value={42}
        subtitle="+3 today"
        icon={<BarChart3 size={30} />}
      />

    </div>
  );
}