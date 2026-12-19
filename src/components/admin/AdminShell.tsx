"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AdminProvider } from "./AdminContext";

const LINKS = [
  { href: "/admin/tours", label: "Tours" },
  { href: "/admin/stay", label: "Stay" },
  { href: "/admin/pages", label: "Page text" },
  { href: "/admin/settings", label: "Contact & prices" },
  { href: "/admin/history", label: "History & undo" },
];

export default function AdminShell({ name, practice, children }: { name: string; practice: boolean; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  };

  return (
    <AdminProvider>
      <div className="min-h-screen bg-neutral-100">
        {practice && (
          <div className="bg-amber-100 px-4 py-1.5 text-center text-xs font-semibold text-amber-900">
            Practice mode: saves change the files on this computer only, not the live website.
          </div>
        )}
        <header className="sticky top-0 z-40 bg-brand-dark text-white shadow">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 pb-2 pt-3">
            <Link href="/admin" className="font-display text-lg leading-tight">
              <span className="sm:hidden">Admin</span>
              <span className="hidden sm:inline">Wonderland admin</span>
            </Link>
            <div className="flex items-center gap-2">
              <a
                href="/"
                target="_blank"
                className="rounded-full bg-brand-honey px-4 py-2 text-sm font-bold text-brand-dark hover:bg-brand-honey-dark"
              >
                View website ↗
              </a>
              <button
                type="button"
                onClick={logout}
                title={`Logged in as ${name}`}
                className="rounded-full border-2 border-white/80 px-4 py-1.5 text-sm font-bold text-white hover:bg-white hover:text-brand-dark"
              >
                Log out
              </button>
            </div>
          </div>
          {/* Sections: one row, swipe sideways on a phone */}
          <nav className="mx-auto flex max-w-3xl gap-1 overflow-x-auto px-2 pb-2 text-sm [scrollbar-width:none]">
            {LINKS.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`shrink-0 rounded-full px-3 py-1.5 font-semibold ${active ? "bg-white text-brand-dark" : "text-white/85 hover:bg-white/10 hover:text-white"}`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </header>
        <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
      </div>
    </AdminProvider>
  );
}
