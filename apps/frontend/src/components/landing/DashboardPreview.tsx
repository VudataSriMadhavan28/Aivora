import {
  Bot,
  TrendingUp,
  Calendar,
  CheckCircle2,
} from "lucide-react";

export default function DashboardPreview() {
  const activities = [
    "Lead qualified successfully",
    "Meeting booked automatically",
    "Follow-up email sent",
    "Customer replied",
  ];

  return (
    <section className="bg-slate-50 py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="font-semibold uppercase tracking-widest text-indigo-600">
            Dashboard Preview
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Manage Every AI Employee
            <br />
            From One Dashboard
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Monitor performance, assign work, and track every AI employee
            in one beautiful dashboard.
          </p>
        </div>

        {/* Dashboard Card */}
        <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">

          {/* Header */}
          <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-center md:justify-between">

            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-indigo-100 p-4">
                <Bot className="h-8 w-8 text-indigo-600" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900">
                  AI Sales Agent
                </h3>

                <p className="text-slate-500">
                  Working 24/7
                </p>
              </div>
            </div>

            <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 font-medium text-green-700">
              🟢 Active
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl bg-indigo-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <TrendingUp className="mb-4 h-8 w-8 text-indigo-600" />

              <p className="text-sm text-slate-500">
                Leads Today
              </p>

              <h3 className="mt-2 text-4xl font-bold text-slate-900">
                247
              </h3>
            </div>

            <div className="rounded-2xl bg-violet-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <Calendar className="mb-4 h-8 w-8 text-violet-600" />

              <p className="text-sm text-slate-500">
                Meetings
              </p>

              <h3 className="mt-2 text-4xl font-bold text-slate-900">
                31
              </h3>
            </div>

            <div className="rounded-2xl bg-green-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <TrendingUp className="mb-4 h-8 w-8 text-green-600" />

              <p className="text-sm text-slate-500">
                Revenue
              </p>

              <h3 className="mt-2 text-4xl font-bold text-slate-900">
                +38%
              </h3>
            </div>

          </div>

          {/* Recent Activity */}
          <div className="mt-12">

            <h4 className="mb-6 text-2xl font-semibold text-slate-900">
              Recent Activity
            </h4>

            <div className="space-y-4">
              {activities.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <CheckCircle2 className="h-6 w-6 text-green-600" />

                  <span className="text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Bottom Space */}
        <div className="h-16"></div>

      </div>
    </section>
  );
}