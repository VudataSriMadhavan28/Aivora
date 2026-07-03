import EmployeeGrid from "@/components/dashboard/employees/EmployeeGrid";
import EmployeeStats from "@/components/dashboard/employees/EmployeeStats";
import EmployeeSearch from "@/components/dashboard/employees/EmployeeSearch";
import CreateEmployeeButton from "@/components/dashboard/employees/CreateEmployeeButton";

export default function EmployeesPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            AI Employees
          </h1>

          <p className="text-gray-500">
            Manage your AI workforce.
          </p>
        </div>

        <CreateEmployeeButton />
      </div>

      <EmployeeStats />

      <EmployeeSearch />

      <EmployeeGrid />
    </div>
  );
}