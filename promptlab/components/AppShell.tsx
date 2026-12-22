import Link from "next/link";
import { NavLinks } from "@/components/NavLinks";
import { MobileNav } from "@/components/MobileNav";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Desktop fixed sidebar */}
      <aside className="hidden md:fixed md:inset-y-0 md:left-0 md:flex md:w-60 md:flex-col md:border-r md:border-border md:bg-surface">
        <div className="flex h-14 items-center border-b border-border px-5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-text-primary"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-border bg-bg font-mono text-xs font-semibold text-accent">
              P
            </span>
            <span>PromptLab</span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          <NavLinks />
        </div>

        <div className="border-t border-border px-5 py-3">
          <p className="font-mono text-xs text-text-muted">workspace · v0.1.0</p>
        </div>
      </aside>

      {/* Mobile header & drawer */}
      <MobileNav />

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col md:pl-60">
        <main className="mx-auto w-full max-w-5xl min-w-0 px-4 py-6 sm:px-6 md:px-8 md:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
