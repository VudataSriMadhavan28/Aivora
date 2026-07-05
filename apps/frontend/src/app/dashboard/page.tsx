import DashboardHero from "@/components/dashboard/DashboardHero";
import StatsSection from "@/components/dashboard/StatsSection";
import QuickActions from "@/components/dashboard/QuickActions";
import RecentActivity from "@/components/dashboard/RecentActivity";

import EmployeeStats from "@/components/dashboard/employees/EmployeeStats";
import SearchInput from "@/components/dashboard/employees/SearchInput";
import EmployeeGrid from "@/components/dashboard/employees/EmployeeGrid";
import CreateEmployeeButton from "@/components/dashboard/employees/CreateEmployeeButton";

type Props = {
  searchParams: Promise<{
    search?: string;
  }>;
};

export default async function DashboardPage({
  searchParams,
}: Props) {
  const { search } = await searchParams;

  return (
    <div className="space-y-10">

      {/* Hero */}
      <DashboardHero />

      {/* Dashboard Statistics */}
      <StatsSection />

      {/* Quick Actions + Recent Activity */}
      <div className="grid gap-8 xl:grid-cols-3">

        <div className="xl:col-span-2">
          <QuickActions />
        </div>

        <RecentActivity />

      </div>

      {/* Employee Management */}
      <div className="space-y-8">

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>
            <h2 className="text-3xl font-bold">
              AI Employees
            </h2>

            <p className="text-slate-500">
              Manage your AI workforce.
            </p>
          </div>

          <CreateEmployeeButton />

        </div>

        <EmployeeStats />

        <SearchInput />

        <EmployeeGrid search={search} />

      </div>

    </div>
  );
}