"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateBrain } from "@/actions/updateBrain";
import { toast } from "sonner";

type Props = {
  employee: {
    id: string;
    model: string;
    systemPrompt?: string | null;
    temperature?: number;
    memoryEnabled?: boolean;
  };
};

export default function BrainForm({ employee }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [model, setModel] = useState(
    employee.model || "gemini-2.5-flash"
  );

  const [temperature, setTemperature] = useState(
    employee.temperature ?? 0.7
  );

  const [memoryEnabled, setMemoryEnabled] = useState(
    employee.memoryEnabled ?? true
  );

  const [systemPrompt, setSystemPrompt] = useState(
    employee.systemPrompt ?? ""
  );

  async function handleSave() {
    startTransition(async () => {
      try {
        await updateBrain({
          id: employee.id,
          model,
          systemPrompt,
          temperature,
          memoryEnabled,
        });

        toast.success("AI Brain updated successfully!");

        router.refresh();
      } catch (error) {
        console.error(error);
        toast.error("Failed to update AI Brain.");
      }
    });
  }

  return (
    <div className="space-y-8">
      {/* AI Model */}
      <div>
        <label className="mb-2 block font-medium">
          AI Model
        </label>

        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full rounded-lg border p-3"
        >
          <option value="gemini-2.5-flash">
            Gemini 2.5 Flash (Fast)
          </option>

          <option value="gemini-2.5-pro">
            Gemini 2.5 Pro (Powerful)
          </option>
        </select>
      </div>

      {/* Temperature */}
      <div>
        <label className="mb-2 block font-medium">
          Temperature
        </label>

        <input
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={temperature}
          onChange={(e) =>
            setTemperature(Number(e.target.value))
          }
          className="w-full"
        />

        <p className="mt-2 text-sm text-slate-500">
          Current: <strong>{temperature}</strong>
        </p>
      </div>

      {/* Memory */}
      <div className="flex items-center gap-3">
        <input
          id="memory"
          type="checkbox"
          checked={memoryEnabled}
          onChange={(e) =>
            setMemoryEnabled(e.target.checked)
          }
        />

        <label htmlFor="memory">
          Enable Conversation Memory
        </label>
      </div>

      {/* System Prompt */}
      <div>
        <label className="mb-2 block font-medium">
          System Prompt
        </label>

        <textarea
          rows={10}
          value={systemPrompt}
          onChange={(e) =>
            setSystemPrompt(e.target.value)
          }
          placeholder="Example: You are an expert sales assistant. Always answer professionally and briefly."
          className="w-full rounded-lg border p-4"
        />
      </div>

      {/* Save */}
      <button
        type="button"
        onClick={handleSave}
        disabled={isPending}
        className="rounded-xl bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-700 disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Save Configuration"}
      </button>
    </div>
  );
}