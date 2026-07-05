"use client";

import { EMAIL_LANGUAGES } from "@/constants/email";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function LanguageSelector({
  value,
  onChange,
}: Props) {
  return (
    <div>
      <label className="mb-2 block font-medium">
        Language
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border p-3"
      >
        {EMAIL_LANGUAGES.map((language) => (
          <option key={language}>
            {language}
          </option>
        ))}
      </select>
    </div>
  );
}