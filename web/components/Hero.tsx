"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bot } from "lucide-react";
import { landingCopy } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { revealVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

function renderHeadlineLine(line: string) {
  const segments = line.split(/(OpenClaw|60 Seconds)/g).filter(Boolean);

  return segments.map((segment, index) => {
    if (segment === "OpenClaw") {
      return (
        <span key={`${segment}-${index}`} className="hero-openclaw-cluster">
          <span className="hero-lobster" aria-hidden>
            🦞
          </span>
          <span className="hero-openclaw">{segment}</span>
        </span>
      );
    }

    if (segment === "60 Seconds") {
      return (
        <span key={`${segment}-${index}`} className="hero-speed">
          {segment}
        </span>
      );
    }

    return <span key={`${segment}-${index}`}>{segment}</span>;
  });
}

export function Hero() {
  const { hero } = landingCopy;
  const lines = hero.headline.split("\n");
  const prompts = hero.prompts?.length ? hero.prompts : [hero.prompt];
  const eyebrow =
    "eyebrow" in hero && typeof hero.eyebrow === "string" ? hero.eyebrow : undefined;
  const metricLine =
    "metricLine" in hero && typeof hero.metricLine === "string" ? hero.metricLine : undefined;
  const [activePrompt, setActivePrompt] = useState(0);

  useEffect(() => {
    if (prompts.length <= 1) {
      return undefined;
    }

    const id = window.setInterval(() => {
      setActivePrompt((prev) => (prev + 1) % prompts.length);
    }, 3000);

    return () => window.clearInterval(id);
  }, [prompts.length]);

  return (
    <motion.section
      className="section-shell relative overflow-visible pb-20 pt-16 md:pb-28 md:pt-24"
      variants={revealVariants}
      initial="hidden"
      animate="show"
    >
      <div className="hero-arc hero-arc-main" />
      <div className="hero-arc hero-arc-soft" />
      <div className="hero-core-glow" />

      <div className="relative mx-auto max-w-[980px] text-center">
        {eyebrow ? (
          <p className="mb-5 inline-flex items-center rounded-full border border-borderStrong bg-white/[0.04] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-muted sm:text-sm">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="hero-title-shadow font-heading text-[2.95rem] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[3.5rem] md:text-[4.2rem] lg:text-[4.55rem]">
          {lines.map((line, index) => (
            <span key={line} className={cn("block", index === 0 && "xl:whitespace-nowrap")}>
              {renderHeadlineLine(line)}
            </span>
          ))}
        </h1>

        <p className="mx-auto mt-6 max-w-[700px] text-base leading-relaxed text-muted sm:text-[1.14rem]">
          {hero.subhead}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={hero.primaryCta.href}>
            <Button size="lg" className="gap-2">
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {metricLine ? (
          <p className="mt-7 text-sm text-muted2">{metricLine}</p>
        ) : null}

        <div className="relative mx-auto mt-11 max-w-3xl">
          <div className="absolute inset-x-6 -bottom-5 h-11 rounded-2xl bg-gradient-to-r from-accent/25 via-accent2/20 to-accent/25 blur-xl" />
          <div className="absolute inset-x-10 -bottom-9 h-10 rounded-2xl bg-gradient-to-r from-accent2/20 via-accent/15 to-accent2/20 blur-xl" />

          <div className="glass-panel-strong relative flex items-center justify-between gap-3 rounded-2xl px-4 py-4 text-left sm:px-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-borderStrong bg-gradient-to-br from-accent/45 to-accent2/45 text-white">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted2">OpenClaw prompt</p>
                <div className="relative mt-1 min-h-[25px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={prompts[activePrompt]}
                      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="hero-prompt-text text-sm sm:text-base"
                    >
                      {prompts[activePrompt]}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="mt-2 flex gap-1.5">
                  {prompts.map((prompt, index) => (
                    <span
                      key={prompt}
                      className={cn(
                        "h-1 rounded-full transition-all duration-300",
                        index === activePrompt
                          ? "w-7 bg-gradient-to-r from-accent to-accent2"
                          : "w-2 bg-white/25"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="hidden items-center gap-1.5 sm:flex">
              <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
