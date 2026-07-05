"use client";

import {
  Mail,
  FileText,
  BarChart3,
  PhoneCall,
} from "lucide-react";

import SkillCard from "./SkillCard";

type Props = {
  employeeId: string;
};

export default function SkillsGrid({
  employeeId,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <SkillCard
        title="Email Writer"
        description="Generate professional business emails."
        href={`/dashboard/employees/${employeeId}/skills/email`}
        icon={<Mail size={28} />}
      />

      <SkillCard
        title="Quotation Generator"
        description="Create professional quotations instantly."
        href={`/dashboard/employees/${employeeId}/skills/quotation`}
        icon={<FileText size={28} />}
      />

      <SkillCard
        title="Sales Report"
        description="Generate professional sales reports."
        href={`/dashboard/employees/${employeeId}/skills/reports`}
        icon={<BarChart3 size={28} />}
      />

      <SkillCard
        title="Customer Follow-up"
        description="Generate follow-up emails and messages."
        href={`/dashboard/employees/${employeeId}/skills/followup`}
        icon={<PhoneCall size={28} />}
      />
    </div>
  );
}