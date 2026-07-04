"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ChatInput() {
  const [message, setMessage] = useState("");

  return (
    <div className="flex gap-3 border-t bg-white p-4">
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message..."
        className="flex-1 rounded-xl border px-4 py-3 outline-none"
      />

      <button
        className="rounded-xl bg-indigo-600 px-5 text-white hover:bg-indigo-700"
      >
        <Send className="h-5 w-5" />
      </button>
    </div>
  );
}