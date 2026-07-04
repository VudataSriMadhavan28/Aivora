import CreateEmployeeButton from "@/components/dashboard/employees/CreateEmployeeButton";
import EmployeeGrid from "@/components/dashboard/employees/EmployeeGrid";
import EmployeeStats from "@/components/dashboard/employees/EmployeeStats";
import SearchInput from "@/components/dashboard/employees/SearchInput";

type Props = {
  searchParams: Promise<{
    search?: string;
  }>;
};

export default async function EmployeesPage({ searchParams }: Props) {
  const { search } = await searchParams;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold">AI Employees</h1>
          <p className="text-muted-foreground">
            Manage your AI workforce.
          </p>
        </div>

        <CreateEmployeeButton />
      </div>

      <EmployeeStats />

      <SearchInput />

      <EmployeeGrid search={search} />
    </div>
  );
}