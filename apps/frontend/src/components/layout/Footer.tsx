export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-indigo-400">
              Aivora
            </h2>

            <p className="mt-4 text-slate-400 leading-7">
              Hire AI Employees to automate sales, customer support,
              scheduling and business operations.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Product
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li className="hover:text-white cursor-pointer">Features</li>
              <li className="hover:text-white cursor-pointer">Pricing</li>
              <li className="hover:text-white cursor-pointer">Dashboard</li>
              <li className="hover:text-white cursor-pointer">AI Agents</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Company
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li className="hover:text-white cursor-pointer">About</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Blog</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Contact
            </h3>

            <p className="text-slate-400">
              support@aivora.ai
            </p>

            <p className="mt-2 text-slate-400">
              Hyderabad, India
            </p>
          </div>

        </div>

        <div className="mt-16 border-t border-slate-700 pt-8 flex flex-col items-center justify-between gap-4 md:flex-row">

          <p className="text-slate-500">
            © 2026 Aivora. All rights reserved.
          </p>

          <div className="flex gap-6 text-slate-400">
            <span className="cursor-pointer hover:text-white">
              Privacy
            </span>

            <span className="cursor-pointer hover:text-white">
              Terms
            </span>

            <span className="cursor-pointer hover:text-white">
              Cookies
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}