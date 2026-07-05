import { ReactNode } from "react";

type Props = {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: ReactNode;
};

export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
}: Props) {
  return (
    <div className="group rounded-2xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className="mt-2 text-4xl font-bold">
            {value}
          </h2>

          {subtitle && (
            <p className="mt-2 text-sm text-emerald-600">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 transition group-hover:scale-110">
          {icon}
        </div>

      </div>

    </div>
  );
}