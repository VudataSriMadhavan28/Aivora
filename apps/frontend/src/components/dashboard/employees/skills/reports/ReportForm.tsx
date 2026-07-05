"use client";

import { useState, useTransition } from "react";

import { generateReport } from "@/actions/skills/generateReport";

import AIField from "@/components/ai/AIField";
import AITextarea from "@/components/ai/AITextarea";
import AISubmitButton from "@/components/ai/AISubmitButton";
import AIResponse from "@/components/ai/AIResponse";

import LanguageSelector from "../email/LanguageSelector";

type Props = {
  model: string;
};

export default function ReportForm({
  model,
}: Props) {
  const [employeeName, setEmployeeName] = useState("");
  const [reportPeriod, setReportPeriod] = useState("");
  const [salesTarget, setSalesTarget] = useState("");
  const [salesAchieved, setSalesAchieved] = useState("");
  const [newCustomers, setNewCustomers] = useState("");
  const [followUpsCompleted, setFollowUpsCompleted] =
    useState("");
  const [challenges, setChallenges] = useState("");
  const [additionalNotes, setAdditionalNotes] =
    useState("");
  const [language, setLanguage] =
    useState("English");

  const [report, setReport] = useState("");

  const [isPending, startTransition] =
    useTransition();

  function handleGenerate() {
    if (
      !employeeName ||
      !reportPeriod ||
      !salesTarget ||
      !salesAchieved
    ) {
      alert("Please fill all required fields.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await generateReport({
          model,
          employeeName,
          reportPeriod,
          salesTarget,
          salesAchieved,
          newCustomers,
          followUpsCompleted,
          challenges,
          additionalNotes,
          language,
        });

        setReport(result);
      } catch (error) {
        console.error(error);
        alert("Failed to generate report.");
      }
    });
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border bg-white p-8 shadow-sm space-y-6">

        <AIField
          label="Employee Name"
          placeholder="John Smith"
          value={employeeName}
          onChange={setEmployeeName}
        />

        <AIField
          label="Report Period"
          placeholder="June 2026"
          value={reportPeriod}
          onChange={setReportPeriod}
        />

        <AIField
          label="Sales Target"
          placeholder="₹5,00,000"
          value={salesTarget}
          onChange={setSalesTarget}
        />

        <AIField
          label="Sales Achieved"
          placeholder="₹4,35,000"
          value={salesAchieved}
          onChange={setSalesAchieved}
        />

        <AIField
          label="New Customers"
          placeholder="25"
          value={newCustomers}
          onChange={setNewCustomers}
        />

        <AIField
          label="Follow-ups Completed"
          placeholder="48"
          value={followUpsCompleted}
          onChange={setFollowUpsCompleted}
        />

        <AITextarea
          label="Challenges"
          placeholder="Mention challenges faced..."
          value={challenges}
          onChange={setChallenges}
          rows={3}
        />

        <AITextarea
          label="Additional Notes"
          placeholder="Any extra observations..."
          value={additionalNotes}
          onChange={setAdditionalNotes}
          rows={3}
        />

        <LanguageSelector
          value={language}
          onChange={setLanguage}
        />

        <AISubmitButton
          loading={isPending}
          onClick={handleGenerate}
        >
          Generate Report
        </AISubmitButton>

      </div>

      <AIResponse
        title="Generated Sales Report"
        content={report}
      />
    </div>
  );
}