import EmptyChat from "./EmptyChat";

export default function ChatWindow() {
  return (
    <div className="flex h-[600px] flex-col overflow-hidden rounded-2xl border bg-slate-50">
      <div className="flex-1 overflow-y-auto p-6">
        <EmptyChat />
      </div>
    </div>
  );
}