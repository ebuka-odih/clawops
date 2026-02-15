"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Sparkles } from "lucide-react";
import { APP_NAME } from "@/lib/content";
import { clearSession } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/app", label: "Dashboard" },
  { href: "/app/packs", label: "Packs" },
  { href: "/app/brand", label: "Brand" },
  { href: "/app/integrations", label: "Integrations" },
  { href: "/app/settings", label: "Settings" }
];

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="min-h-screen pb-12">
      <header className="section-shell sticky top-4 z-30 py-4">
        <div className="glass-panel mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5">
          <Link href="/app" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-heading text-sm font-semibold tracking-wide sm:text-base">
              {APP_NAME}
            </span>
          </Link>

          <nav className="flex flex-wrap items-center gap-1 rounded-xl border border-borderGlass bg-white/[0.02] p-1 text-sm">
            {links.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/app" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-1.5 transition",
                    isActive
                      ? "bg-gradient-to-r from-accent/30 to-accent2/30 text-textMain"
                      : "text-muted hover:text-textMain"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Button
            variant="secondary"
            size="sm"
            className="gap-1.5"
            onClick={() => {
              clearSession();
              router.push("/login");
            }}
          >
            <LogOut className="h-3.5 w-3.5" />
            Log out
          </Button>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
