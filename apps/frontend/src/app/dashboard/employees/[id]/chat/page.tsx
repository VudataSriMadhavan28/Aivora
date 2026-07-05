import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Chat from "@/components/dashboard/chat/Chat";
import { getConversation } from "@/actions/chat/getConversation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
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

  // Load conversation
  const conversation = await getConversation(employee.id);

  const messages: ChatMessage[] =
    conversation?.messages.map((message) => ({
      role:
        message.role === "user"
          ? "user"
          : "assistant",
      content: message.content,
    })) ?? [];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">
          💬 Chat with {employee.name}
        </h1>

        <p className="mt-2 text-muted-foreground">
          Talk to your AI employee powered by Gemini.
        </p>
      </div>

      {/* Employee Card */}
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">
              {employee.name}
            </h2>

            <p className="text-slate-500">
              {employee.role}
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-slate-500">
              Model
            </p>

            <p className="font-medium">
              {employee.model}
            </p>
          </div>
        </div>
      </div>

      {/* Chat */}
      <Chat
        employeeId={employee.id}
        initialMessages={messages}
      />
    </div>
  );
}