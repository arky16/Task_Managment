import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">

        {/* Left — logo + nav links */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="h-5 w-5 rounded bg-white" />
            <span className="text-sm font-semibold tracking-tight text-white">
              TaskFlow
            </span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/tasks"
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              Tasks
            </Link>
            <Link
              href="/account"
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              Account
            </Link>
          </nav>
        </div>

        {/* Right — auth */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-zinc-400 transition-colors hover:text-white"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
          >
            Register
          </Link>
        </div>

      </div>
    </header>
  );
}
