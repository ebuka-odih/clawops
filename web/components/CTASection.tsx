"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealSection } from "@/components/RevealSection";
import { Button } from "@/components/ui/button";
import { landingCopy } from "@/lib/content";

export function CTASection() {
  return (
    <RevealSection className="section-shell pb-20 pt-12 md:pb-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-borderStrong bg-[radial-gradient(700px_circle_at_50%_-10%,rgba(139,92,246,.28),transparent_68%),linear-gradient(120deg,rgba(25,15,42,.9),rgba(14,10,26,.94))] p-8 text-center md:p-12">
        <div className="pointer-events-none absolute -top-16 left-1/2 h-40 w-[70%] -translate-x-1/2 rounded-full bg-accent/25 blur-3xl" />
        <div className="relative">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl md:text-5xl">
            {landingCopy.bottomCta.headline}
          </h2>
          {"subhead" in landingCopy.bottomCta && landingCopy.bottomCta.subhead ? (
            <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:text-base">
              {landingCopy.bottomCta.subhead}
            </p>
          ) : null}
          <div className="mt-7">
            <Link href={landingCopy.bottomCta.button.href}>
              <Button size="lg" className="gap-2">
                {landingCopy.bottomCta.button.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
