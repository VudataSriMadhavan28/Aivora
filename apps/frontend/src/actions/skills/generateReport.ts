"use server";

import { generateResponse } from "@/ai/services/generateResponse";
import { buildReportPrompt } from "@/ai/prompts/report";
import { ChatMessage } from "@/types/chat";

type GenerateReportInput = {
  model: string;
  employeeName: string;
  reportPeriod: string;
  salesTarget: string;
  salesAchieved: string;
  newCustomers: string;
  followUpsCompleted: string;
  challenges: string;
  additionalNotes: string;
  language: string;
};

export async function generateReport({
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
}: GenerateReportInput) {
  const prompt = buildReportPrompt({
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

  const messages: ChatMessage[] = [
    {
      role: "user",
      content: prompt,
    },
  ];

  const report = await generateResponse({
    model,
    systemPrompt:
      "You are an expert sales manager. Generate a professional sales performance report with clear sections, insights, strengths, challenges, and recommendations. Return only the report.",
    messages,
    temperature: 0.7,
  });

  return report;
}