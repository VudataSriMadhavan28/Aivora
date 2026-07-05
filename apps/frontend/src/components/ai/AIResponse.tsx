"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  title?: string;
  content: string;
};

export default function AIResponse({
  title = "Generated Result",
  content,
}: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(content);

    setCopied(true);

    toast.success("Copied successfully!");

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  if (!content) return null;

  return (
    <div className="rounded-2xl border bg-white shadow-sm">
      <div className="flex items-center justify-between border-b p-5">
        <h2 className="text-xl font-bold">
          {title}
        </h2>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 rounded-lg border px-4 py-2 hover:bg-slate-50"
        >
          {copied ? (
            <Check className="h-5 w-5 text-green-600" />
          ) : (
            <Copy className="h-5 w-5" />
          )}

          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="p-6">
        <pre className="whitespace-pre-wrap font-sans leading-7 text-slate-700">
          {content}
        </pre>
      </div>
    </div>
  );
}