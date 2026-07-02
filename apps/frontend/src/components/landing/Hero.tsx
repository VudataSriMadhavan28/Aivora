import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-violet-100" />

      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

        {/* Badge */}
        <div className="mb-8 flex items-center gap-2 rounded-full border bg-white px-5 py-2 shadow-sm">
          <Sparkles className="h-4 w-4 text-indigo-600" />
          <span className="text-sm font-medium">
            AI Workforce Platform
          </span>
        </div>

        {/* Heading */}
        <h1 className="max-w-5xl text-6xl font-black leading-tight tracking-tight text-slate-900 md:text-8xl">
          Hire
          <span className="text-indigo-600"> AI Employees </span>
          for Your Business
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-3xl text-xl leading-8 text-slate-600">
          Automate sales, customer support, appointment booking,
          follow-ups and operations with intelligent AI agents that
          work 24/7.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/dashboard">
            <Button size="lg">
              Start Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>

          <Button variant="outline" size="lg">
            Watch Demo
          </Button>
        </div>

      </div>
    </section>
  );
}