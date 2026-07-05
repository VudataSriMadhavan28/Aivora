type BuildEmailPromptInput = {
  recipient: string;
  subject: string;
  purpose: string;
  tone: string;
  language: string;
};

export function buildEmailPrompt({
  recipient,
  subject,
  purpose,
  tone,
  language,
}: BuildEmailPromptInput) {
  return `
You are an experienced Business Communication Specialist.

Write a professional business email.

Requirements:
- Use only the provided information.
- Never invent company names, dates, numbers, or facts.
- Keep the email concise and professional.
- Match the requested tone.
- Use proper business formatting.
- Return only the email.

Recipient:
${recipient}

Subject:
${subject}

Purpose:
${purpose}

Tone:
${tone}

Language:
${language}

Output Format:

Subject: <Subject>

Dear <Recipient>,

<Professional email body>

Kind Regards,

AI Business Assistant
`;
}