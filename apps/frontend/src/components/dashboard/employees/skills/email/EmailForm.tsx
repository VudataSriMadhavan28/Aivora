"use client";

import { useState, useTransition } from "react";

import { generateEmail } from "@/actions/skills/generateEmail";

import AIField from "@/components/ai/AIField";
import AITextarea from "@/components/ai/AITextarea";
import AISubmitButton from "@/components/ai/AISubmitButton";
import AIResponse from "@/components/ai/AIResponse";

import ToneSelector from "./ToneSelector";
import LanguageSelector from "./LanguageSelector";

type Props = {
  model: string;
};

export default function EmailForm({
  model,
}: Props) {
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [purpose, setPurpose] = useState("");
  const [tone, setTone] = useState("Professional");
  const [language, setLanguage] = useState("English");

  const [email, setEmail] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleGenerate() {
    if (!recipient || !subject || !purpose) {
      alert("Please fill all fields.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await generateEmail({
          model,
          recipient,
          subject,
          purpose,
          tone,
          language,
        });

        setEmail(result);
      } catch (error) {
        console.error(error);
        alert("Failed to generate email.");
      }
    });
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border bg-white p-8 shadow-sm space-y-6">
        <AIField
          label="Recipient"
          placeholder="John Smith"
          value={recipient}
          onChange={setRecipient}
        />

        <AIField
          label="Subject"
          placeholder="Product Demo Follow-up"
          value={subject}
          onChange={setSubject}
        />

        <AITextarea
          label="Purpose"
          placeholder="Describe what you want this email to achieve..."
          value={purpose}
          onChange={setPurpose}
          rows={5}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <ToneSelector
            value={tone}
            onChange={setTone}
          />

          <LanguageSelector
            value={language}
            onChange={setLanguage}
          />
        </div>

        <AISubmitButton
          loading={isPending}
          onClick={handleGenerate}
        >
          Generate Email
        </AISubmitButton>
      </div>

      <AIResponse
        title="Generated Email"
        content={email}
      />
    </div>
  );
}