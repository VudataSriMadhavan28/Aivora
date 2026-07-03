import CreateEmployeeButton from "@/components/dashboard/employees/CreateEmployeeButton";
import EmployeeGrid from "@/components/dashboard/employees/EmployeeGrid";
import EmployeeStats from "@/components/dashboard/employees/EmployeeStats";

export default function EmployeesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-4xl font-bold">AI Employees</h1>
          <p className="mt-2 text-gray-500">
            Manage your AI workforce from one place.
          </p>
        </div>

        <CreateEmployeeButton />
      </div>

      <EmployeeStats />

      <EmployeeGrid />
    </div>
  );
}