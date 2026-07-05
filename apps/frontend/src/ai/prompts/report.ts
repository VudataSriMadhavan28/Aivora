type BuildReportPromptInput = {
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

export function buildReportPrompt({
  employeeName,
  reportPeriod,
  salesTarget,
  salesAchieved,
  newCustomers,
  followUpsCompleted,
  challenges,
  additionalNotes,
  language,
}: BuildReportPromptInput) {
  return `
Generate a professional sales performance report.

Employee Name:
${employeeName}

Report Period:
${reportPeriod}

Sales Target:
${salesTarget}

Sales Achieved:
${salesAchieved}

New Customers Acquired:
${newCustomers}

Follow-ups Completed:
${followUpsCompleted}

Challenges Faced:
${challenges}

Additional Notes:
${additionalNotes}

Language:
${language}

Generate a professional report with the following sections:

1. Executive Summary
2. Performance Overview
3. Key Achievements
4. Challenges
5. Recommendations
6. Conclusion

Return only the report.
`;
}