import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import AIAgentPreview from "./AIAgentPreview";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-violet-100" />

      <div className="mx-auto grid min-h-[90vh] max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left Side */}
        <div className="text-center lg:text-left">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 shadow-sm">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            <span className="text-sm font-medium">
              AI Workforce Platform
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-black leading-tight tracking-tight text-slate-900 md:text-7xl">
            Hire{" "}
            <span className="text-indigo-600">
              AI Employees
            </span>
            <br />
            for Your Business
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            Automate sales, customer support, appointment booking,
            follow-ups, and business operations with intelligent AI
            employees that work 24/7.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link href="/login">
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

        {/* Right Side */}
        <div className="hidden lg:block">
          <AIAgentPreview />
        </div>
      </div>
    </section>
  );
}