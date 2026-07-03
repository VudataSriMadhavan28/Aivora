import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left Panel */}
        <div className="hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-slate-900 p-12 text-white lg:flex lg:flex-col lg:justify-center">
          <h1 className="text-5xl font-black">
            Aivora
          </h1>

          <p className="mt-6 text-xl leading-8 text-slate-200">
            Build, manage and scale your AI workforce from one powerful platform.
          </p>

          <div className="mt-12 space-y-6">
            <div>🤖 AI Employees working 24/7</div>
            <div>📈 Increase productivity</div>
            <div>⚡ Automate repetitive tasks</div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex items-center justify-center p-8">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}