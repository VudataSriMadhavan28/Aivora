import { Bot } from "lucide-react";
import { redirect } from "next/navigation";
import { createEmployee } from "@/actions/employee";

export default function NewEmployeePage() {
  return (
    <div className="mx-auto max-w-3xl">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Create AI Employee</h1>
        <p className="mt-2 text-gray-500">
          Configure a new AI employee for your business.
        </p>
      </div>

      {/* Form Card */}
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <Bot className="h-8 w-8 text-indigo-600" />
          <h2 className="text-2xl font-semibold">Employee Details</h2>
        </div>

        <form
          action={async (formData: FormData) => {
            "use server";

            await createEmployee(formData);

            redirect("/dashboard/employees");
          }}
          className="space-y-6"
        >
          {/* Employee Name */}
          <div>
            <label className="mb-2 block font-medium">
              Employee Name
            </label>

            <input
              name="name"
              type="text"
              placeholder="Sales AI"
              required
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-indigo-500"
            />
          </div>

          {/* Role */}
          <div>
            <label className="mb-2 block font-medium">
              Role
            </label>

            <input
              name="role"
              type="text"
              placeholder="Lead Generation"
              required
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-indigo-500"
            />
          </div>

          {/* AI Model */}
          <div>
            <label className="mb-2 block font-medium">
              AI Model
            </label>

            <select
              name="model"
              required
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-indigo-500"
            >
              <option value="GPT-5">GPT-5</option>
              <option value="Gemini 2.5">Gemini 2.5</option>
              <option value="Claude">Claude</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Create Employee
          </button>
        </form>
      </div>
    </div>
  );
}