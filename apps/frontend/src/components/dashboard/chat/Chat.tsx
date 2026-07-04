"use client";

import { useState, useTransition } from "react";
import { Send } from "lucide-react";
import { sendMessage } from "@/actions/sendMessage";
import ChatMessage from "./ChatMessage";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Props = {
  employeeId: string;
};

export default function Chat({ employeeId }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();

  async function handleSend() {
    if (!input.trim() || isPending) return;

    const userMessage = input.trim();

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setInput("");

    startTransition(async () => {
      try {
        const reply = await sendMessage({
          employeeId,
          message: userMessage,
        });

        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: reply,
          },
        ]);
      } catch (error) {
        console.error("Chat Error:", error);

        const message =
          error instanceof Error
            ? error.message
            : "Unknown error occurred.";

        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `❌ ${message}`,
          },
        ]);
      }
    });
  }

  return (
    <div className="flex h-[650px] flex-col rounded-2xl border bg-white shadow-sm">
      <div className="flex-1 space-y-4 overflow-y-auto p-6">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-slate-500">
              Start chatting with your AI employee.
            </p>
          </div>
        ) : (
          messages.map((message, index) => (
            <ChatMessage
              key={index}
              role={message.role}
              content={message.content}
            />
          ))
        )}
      </div>

      <div className="flex gap-3 border-t p-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Type your message..."
          className="flex-1 rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={handleSend}
          disabled={isPending}
          className="rounded-xl bg-indigo-600 px-5 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "..." : <Send className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
}