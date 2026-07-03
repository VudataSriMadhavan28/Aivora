export default function EmployeeStats() {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="text-gray-500">Total Employees</h3>
        <p className="mt-2 text-4xl font-bold">3</p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="text-gray-500">Active</h3>
        <p className="mt-2 text-4xl font-bold text-green-600">2</p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="text-gray-500">Paused</h3>
        <p className="mt-2 text-4xl font-bold text-yellow-500">1</p>
      </div>
    </div>
  );
}