import {
  Bot,
  Headset,
  Calendar,
  TrendingUp,
  Mail,
  Workflow,
} from "lucide-react";

const features = [
  {
    title: "AI Sales Agent",
    description:
      "Finds leads, qualifies prospects and books meetings automatically.",
    icon: Bot,
  },
  {
    title: "AI Support Agent",
    description:
      "Answers customer questions instantly, 24/7.",
    icon: Headset,
  },
  {
    title: "AI Scheduler",
    description:
      "Schedules meetings and manages your calendar.",
    icon: Calendar,
  },
  {
    title: "AI Analytics",
    description:
      "Tracks performance with real-time insights.",
    icon: TrendingUp,
  },
  {
    title: "Email Automation",
    description:
      "Creates and sends personalized follow-up emails.",
    icon: Mail,
  },
  {
    title: "Workflow Automation",
    description:
      "Connects your business tools and automates repetitive work.",
    icon: Workflow,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="font-semibold uppercase tracking-widest text-indigo-600">
            Features
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            AI Employees for Every Department
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Deploy specialized AI employees that help your business grow,
            reduce costs, and save valuable time.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-indigo-100 p-4">
                  <Icon className="h-8 w-8 text-indigo-600" />
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}