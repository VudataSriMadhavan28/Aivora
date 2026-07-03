"use client";

import { useUser } from "@clerk/nextjs";

export default function WelcomeCard() {
  const { user } = useUser();

  return (
    <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white shadow-lg">
      <h1 className="text-4xl font-bold">
        Welcome back{user?.firstName ? `, ${user.firstName}` : ""}! 👋
      </h1>

      <p className="mt-3 text-indigo-100">
        Your AI employees are ready to work.
      </p>
    </div>
  );
}