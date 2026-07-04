type Props = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatMessage({ role, content }: Props) {
  const isUser = role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[75%] rounded-2xl px-5 py-3 shadow-sm ${
          isUser
            ? "bg-indigo-600 text-white"
            : "border bg-white text-slate-900"
        }`}
      >
        <p className="text-sm leading-7">{content}</p>
      </div>
    </div>
  );
}