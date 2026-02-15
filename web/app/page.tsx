"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Fingerprint, Send, WandSparkles } from "lucide-react";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Hero } from "@/components/Hero";
import { FeatureGrid } from "@/components/FeatureGrid";
import { UseCaseTabs } from "@/components/UseCaseTabs";
import { CTASection } from "@/components/CTASection";
import { landingCopy } from "@/lib/content";
import { cardHoverMotion } from "@/lib/motion";
import { RevealSection } from "@/components/RevealSection";

export default function LandingPage() {
  const stepIcons = [Fingerprint, WandSparkles, Send];

  return (
    <>
      <GlassNavbar />
      <Hero />

      <RevealSection className="section-shell py-12 md:py-16">
        <div className="mx-auto max-w-6xl space-y-7">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted2">How it works</p>
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
              A simple weekly loop your team can trust
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-muted sm:text-base">
              ContentClaw keeps strategy, production, and approvals in one operating flow powered by OpenClaw.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.05fr_1.95fr]">
            <article className="glass-panel-strong rounded-3xl p-5 sm:p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted2">What you get each week</p>
              <ul className="mt-4 space-y-3">
                {[
                  "A complete weekly content pack",
                  "Fast approval workflow for your team",
                  "Telegram-ready delivery and export flow",
                  "Consistent brand tone across outputs"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <div className="relative grid gap-4 md:grid-cols-3">
              {landingCopy.setupSteps.map((step, idx) => {
                const Icon = stepIcons[idx] ?? WandSparkles;

                return (
                  <motion.article
                    key={step.title}
                    {...cardHoverMotion}
                    className="glass-panel relative h-full rounded-2xl p-5 transition hover:border-borderStrong hover:shadow-ringGlow"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-borderStrong bg-white/[0.03] text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted2">
                      Step 0{idx + 1}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-semibold">{step.title}</h3>
                    <p className="mt-3 text-sm text-muted">{step.body}</p>
                    {"detail" in step && step.detail ? (
                      <p className="mt-3 text-xs text-accent/90 sm:text-sm">{step.detail}</p>
                    ) : null}
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </RevealSection>

      <FeatureGrid />
      <UseCaseTabs />

      <RevealSection id="faq" className="section-shell py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-5">
            <p className="text-xs uppercase tracking-[0.2em] text-muted2">FAQ</p>
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
              Clear answers before you start
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                q: "Do I need technical setup before I start?",
                a: "No. You can start right away: add your business details and generate your first weekly content pack."
              },
              {
                q: "Can non-technical teams use this?",
                a: "Yes. The workflow is built for marketers and operators: prompt, review, approve, and deliver."
              },
              {
                q: "What happens after approval?",
                a: "Approved content can be sent to Telegram, exported, or pushed into your publishing workflow."
              }
            ].map((faq) => (
              <article key={faq.q} className="glass-panel rounded-2xl p-5">
                <h3 className="font-heading text-lg font-semibold">{faq.q}</h3>
                <p className="mt-2 text-sm text-muted">{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      <CTASection />
    </>
  );
}
