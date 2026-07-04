"use client";

import { useState } from "react";

type EmployeeFormProps = {
  employee: {
    id: string;
    name: string;
    role: string;
    model: string;
    status: string;
  };
  onSubmit: (data: {
    id: string;
    name: string;
    role: string;
    model: string;
    status: string;
  }) => Promise<void>;
};

export default function EmployeeForm({
  employee,
  onSubmit,
}: EmployeeFormProps) {
  const [name, setName] = useState(employee.name);
  const [role, setRole] = useState(employee.role);
  const [model, setModel] = useState(employee.model);
  const [status, setStatus] = useState(employee.status);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    await onSubmit({
      id: employee.id,
      name,
      role,
      model,
      status,
    });

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Name
        </label>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Role
        </label>

        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Model
        </label>

        <input
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Status
        </label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full rounded-lg border p-3"
        >
          <option value="Active">Active</option>
          <option value="Paused">Paused</option>
        </select>
      </div>

      <button
        disabled={loading}
        className="rounded-lg bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}