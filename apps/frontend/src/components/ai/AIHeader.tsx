"use client";

type Props = {
  title: string;
  description: string;
};

export default function AIHeader({
  title,
  description,
}: Props) {
  return (
    <div className="space-y-2">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">
        {title}
      </h1>

      <p className="max-w-2xl text-slate-500">
        {description}
      </p>

      <div className="mt-4 h-px w-full bg-slate-200" />
    </div>
  );
}