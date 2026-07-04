import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ChatWindow from "@/components/dashboard/chat/ChatWindow";
import ChatInput from "@/components/dashboard/chat/ChatInput";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ChatPage({ params }: Props) {
  const { id } = await params;

  const employee = await prisma.employee.findUnique({
    where: {
      id,
    },
  });

  if (!employee) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">
          💬 Chat with {employee.name}
        </h1>

        <p className="mt-2 text-muted-foreground">
          Start a conversation with your AI employee.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
        {/* Chat Header */}
        <div className="border-b bg-slate-50 px-6 py-4">
          <h2 className="text-xl font-semibold">
            {employee.name}
          </h2>

          <p className="text-sm text-slate-500">
            {employee.role}
          </p>
        </div>

        {/* Messages */}
        <ChatWindow />

        {/* Input */}
        <ChatInput />
      </div>
    </div>
  );
}