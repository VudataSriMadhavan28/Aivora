import { Bot } from "lucide-react";

export default function EmptyChat() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <div className="rounded-full bg-indigo-100 p-5">
        <Bot className="h-10 w-10 text-indigo-600" />
      </div>

      <h2 className="mt-6 text-2xl font-bold">
        Start a Conversation
      </h2>

      <p className="mt-2 max-w-md text-slate-500">
        Send a message to your AI employee.
        Responses will appear here.
      </p>
    </div>
  );
}