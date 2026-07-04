"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteEmployee } from "@/actions/deleteEmployee";

type Props = {
  id: string;
};

export default function DeleteEmployeeButton({ id }: Props) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <button
      disabled={isPending}
      onClick={() => {
        const confirmed = window.confirm(
          "Are you sure you want to delete this AI Employee?"
        );

        if (!confirmed) return;

        startTransition(async () => {
          await deleteEmployee(id);
          router.push("/dashboard/employees");
          router.refresh();
        });
      }}
      className="rounded-xl bg-red-600 px-5 py-3 text-white hover:bg-red-700 disabled:opacity-50"
    >
      {isPending ? "Deleting..." : "Delete Employee"}
    </button>
  );
}