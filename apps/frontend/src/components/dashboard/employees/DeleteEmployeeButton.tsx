"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteEmployee } from "@/actions/deleteEmployee";

type Props = {
  id: string;
};

export default function DeleteEmployeeButton({ id }: Props) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => {
        const confirmed = window.confirm(
          "Are you sure you want to delete this employee?"
        );

        if (!confirmed) return;

        startTransition(async () => {
          await deleteEmployee(id);
          window.location.href = "/dashboard/employees";
        });
      }}
      disabled={isPending}
      className="rounded-xl bg-red-600 px-5 py-3 text-white hover:bg-red-700 disabled:opacity-50"
    >
      <Trash2 className="mr-2 inline h-4 w-4" />
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}