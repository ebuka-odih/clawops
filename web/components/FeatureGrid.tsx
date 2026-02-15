"use client";

import { motion } from "framer-motion";
import {
  Bot,
  CalendarClock,
  CheckCheck,
  FileOutput,
  MessageCircleMore,
  RefreshCcw
} from "lucide-react";
import { RevealSection } from "@/components/RevealSection";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { landingCopy } from "@/lib/content";
import { cardHoverMotion } from "@/lib/motion";

const icons = [
  CalendarClock,
  Bot,
  RefreshCcw,
  CheckCheck,
  FileOutput,
  MessageCircleMore
];

export function FeatureGrid() {
  return (
    <RevealSection id="features" className="section-shell py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted2">Features</p>
            <h2 className="font-heading text-3xl font-semibold text-textMain sm:text-4xl">
              Everything your content loop needs
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-muted sm:text-base">
              Plan, create, review, and share your weekly content without juggling multiple tools.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {landingCopy.features.map((feature, idx) => {
            const Icon = icons[idx] ?? Bot;

            return (
              <motion.div key={feature.title} {...cardHoverMotion} className="h-full">
                <Card className="group h-full transition hover:border-borderStrong hover:shadow-ringGlow">
                  <CardContent className="space-y-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-borderStrong bg-white/[0.03] text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="leading-relaxed text-muted">
                      {feature.body}
                    </CardDescription>
                    {"benefit" in feature && feature.benefit ? (
                      <div className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-xs text-accent/90 sm:text-sm">
                        {feature.benefit}
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
