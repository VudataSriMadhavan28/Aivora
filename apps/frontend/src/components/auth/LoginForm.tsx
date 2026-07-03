"use client";

export default function LoginForm() {
  return (
    <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
      <h1 className="text-3xl font-bold text-slate-900">
        Welcome Back 👋
      </h1>

      <p className="mt-2 text-slate-500">
        Sign in to manage your AI workforce.
      </p>

      <form className="mt-8 space-y-5">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="••••••••"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Remember me
          </label>

          <a href="/forgot-password" className="text-indigo-600 hover:underline">
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Sign In
        </button>
      </form>

      <div className="my-6 flex items-center">
        <div className="h-px flex-1 bg-slate-300"></div>
        <span className="mx-3 text-sm text-slate-500">
          OR
        </span>
        <div className="h-px flex-1 bg-slate-300"></div>
      </div>

      <div className="space-y-3">
        <button className="w-full rounded-xl border border-slate-300 py-3 font-medium hover:bg-slate-100">
          Continue with Google
        </button>

        <button className="w-full rounded-xl border border-slate-300 py-3 font-medium hover:bg-slate-100">
          Continue with GitHub
        </button>
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <a
          href="/register"
          className="font-semibold text-indigo-600 hover:underline"
        >
          Create one
        </a>
      </p>
    </div>
  );
}