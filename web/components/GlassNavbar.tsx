"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { APP_NAME, landingCopy } from "@/lib/content";
import { Button } from "@/components/ui/button";

export function GlassNavbar() {
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-center gap-2 px-4 text-xs font-medium text-black sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span>{landingCopy.announcement}</span>
        </div>
      </div>

      <header className="section-shell sticky top-10 z-40 pb-6 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-borderStrong bg-[linear-gradient(102deg,rgba(72,28,122,.42)_0%,rgba(26,7,45,.76)_35%,rgba(40,11,61,.82)_100%)] px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,.5)] backdrop-blur-xl sm:px-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-sm font-bold text-white">
              C
            </span>
            <span className="font-heading text-sm font-semibold tracking-wide sm:text-base">
              {APP_NAME}
            </span>
          </Link>

          <div className="hidden items-center gap-6 text-sm text-muted md:flex">
            {landingCopy.nav.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-textMain">
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-white/[0.05] hover:text-textMain"
            >
              Log in
            </Link>
            <Link href="/setup">
              <Button size="sm" className="gap-1.5">
                Setup <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}
