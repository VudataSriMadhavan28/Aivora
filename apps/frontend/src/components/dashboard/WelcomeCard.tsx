"use client";

import { useUser } from "@clerk/nextjs";
import { Sparkles } from "lucide-react";

export default function WelcomeCard() {
  const { user } = useUser();

  return (
    <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-8 text-white shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-indigo-100">Welcome back</p>

          <h1 className="mt-2 text-4xl font-bold">
            {user?.firstName ?? "Builder"} 👋
          </h1>

          <p className="mt-4 text-indigo-100">
            Your AI workforce is online and ready to automate your business.
          </p>
        </div>

        <div className="rounded-full bg-white/20 p-5">
          <Sparkles size={42} />
        </div>
      </div>
    </div>
  );
}