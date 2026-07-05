"use client";

import { useState, useTransition } from "react";
import { Send } from "lucide-react";
import { sendMessage } from "@/actions/sendMessage";
import ChatMessage from "./ChatMessage";
import type { ChatMessage as ChatMessageType } from "@/types/chat";

type Props = {
  employeeId: string;
  initialMessages?: ChatMessageType[];
};

export default function Chat({
  employeeId,
  initialMessages = [],
}: Props) {
  const [messages, setMessages] =
    useState<ChatMessageType[]>(initialMessages);

  const [input, setInput] = useState("");

  const [isPending, startTransition] = useTransition();

  async function handleSend() {
    if (!input.trim() || isPending) return;

    const userMessage = input.trim();

    // Add user's message immediately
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
        console.error(error);

        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "❌ Something went wrong while generating the response.",
          },
        ]);
      }
    });
  }

  return (
    <div className="flex h-[650px] flex-col rounded-2xl border bg-white shadow-sm">
      {/* Messages */}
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

      {/* Input */}
      <div className="flex gap-3 border-t p-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Type your message..."
          className="flex-1 rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={handleSend}
          disabled={isPending}
          className="flex items-center justify-center rounded-xl bg-indigo-600 px-5 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? (
            <span className="text-sm">...</span>
          ) : (
            <Send className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
}