"use client";

import { EMAIL_TONES } from "@/constants/email";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function ToneSelector({
  value,
  onChange,
}: Props) {
  return (
    <div>
      <label className="mb-2 block font-medium">
        Tone
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border p-3"
      >
        {EMAIL_TONES.map((tone) => (
          <option key={tone}>
            {tone}
          </option>
        ))}
      </select>
    </div>
  );
}