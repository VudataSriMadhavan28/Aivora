import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-3xl font-bold tracking-tight text-indigo-600"
        >
          Aivora
        </Link>

        <nav className="hidden gap-8 text-sm font-medium md:flex">
          <Link href="/" className="hover:text-indigo-600">
            Home
          </Link>

          <Link href="#features" className="hover:text-indigo-600">
            Features
          </Link>

          <Link href="#pricing" className="hover:text-indigo-600">
            Pricing
          </Link>

          <Link href="#contact" className="hover:text-indigo-600">
            Contact
          </Link>
        </nav>

        <Button size="lg">Get Started</Button>
      </div>
    </header>
  );
}