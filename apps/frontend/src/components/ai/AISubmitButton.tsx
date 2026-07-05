"use client";

import { Loader2 } from "lucide-react";

type Props = {
  loading: boolean;
  children: React.ReactNode;
  onClick?: () => void;
};

export default function AISubmitButton({
  loading,
  children,
  onClick,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading && (
        <Loader2 className="h-5 w-5 animate-spin" />
      )}

      {loading ? "Generating..." : children}
    </button>
  );
}