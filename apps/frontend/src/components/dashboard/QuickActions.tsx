import Link from "next/link";
import {
  Plus,
  Mail,
  FileText,
  BarChart3,
} from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      title: "Create AI Employee",
      href: "/dashboard/employees/new",
      icon: <Plus size={24} />,
    },
    {
      title: "Email Writer",
      href: "/dashboard/employees",
      icon: <Mail size={24} />,
    },
    {
      title: "Quotation Generator",
      href: "/dashboard/employees",
      icon: <FileText size={24} />,
    },
    {
      title: "Sales Reports",
      href: "/dashboard/employees",
      icon: <BarChart3 size={24} />,
    },
  ];

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold">
        ⚡ Quick Actions
      </h2>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        {actions.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className="group flex flex-col items-center rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:border-indigo-500 hover:bg-indigo-50 hover:shadow-lg"
          >
            <div className="mb-4 rounded-2xl bg-indigo-100 p-4 text-indigo-600 transition group-hover:scale-110">
              {action.icon}
            </div>

            <span className="text-center font-semibold">
              {action.title}
            </span>
          </Link>
        ))}

      </div>

    </div>
  );
}