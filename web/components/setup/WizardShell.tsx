"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { defaultWizardData } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  createAgent,
  saveBrandProfile,
  triggerGeneration,
  wizardToBrandProfile
} from "@/lib/api";
import { toast } from "@/components/ui/use-toast";
import { wizardStepVariants } from "@/lib/motion";
import type { WizardData } from "@/lib/types";
import { StepNameBot } from "@/components/setup/steps/StepNameBot";
import { StepPersonality } from "@/components/setup/steps/StepPersonality";
import { StepFocus } from "@/components/setup/steps/StepFocus";
import { StepConnect } from "@/components/setup/steps/StepConnect";
import { StepBrandDNA } from "@/components/setup/steps/StepBrandDNA";

const STORAGE_KEY = "contentclaw_wizard_state";

type StepDef = {
  id: string;
  render: (props: {
    data: WizardData;
    setData: React.Dispatch<React.SetStateAction<WizardData>>;
  }) => React.ReactNode;
};

const steps: StepDef[] = [
  { id: "name", render: StepNameBot },
  { id: "persona", render: StepPersonality },
  { id: "focus", render: StepFocus },
  { id: "connect", render: StepConnect },
  { id: "brand", render: StepBrandDNA }
];

function nextMondayLabel() {
  const now = new Date();
  const day = now.getDay();
  const daysUntilMonday = ((8 - day) % 7) || 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() + daysUntilMonday);
  return monday.toISOString().slice(0, 10);
}

export function WizardShell() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(defaultWizardData);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as WizardData;
      setData(parsed);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const progress = ((step + 1) / steps.length) * 100;

  const isNextDisabled = useMemo(() => {
    if (step === 0) {
      return !data.agent_name.trim();
    }

    if (step === 1 && data.agent_persona === "custom") {
      return !data.custom_persona.trim();
    }

    if (step === 4) {
      return !data.brand.business_name.trim() || !data.brand.niche.trim();
    }

    return false;
  }, [data, step]);

  const Current = steps[step].render;

  return (
    <section className="section-shell py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <Card className="rounded-3xl p-2 sm:p-3">
          <CardContent className="space-y-6 p-4 sm:p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted2">Setup Wizard</p>
                <p className="mt-1 font-heading text-lg font-semibold">
                  {String(step + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
                </p>
              </div>
              <div className="w-full max-w-xs">
                <Progress value={progress} />
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={steps[step].id}
                variants={wizardStepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="min-h-[420px]"
              >
                <Current data={data} setData={setData} />
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
                disabled={step === 0 || submitting}
                className="gap-1.5"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>

              {step < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={() => setStep((prev) => Math.min(prev + 1, steps.length - 1))}
                  disabled={isNextDisabled || submitting}
                  className="gap-1.5"
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  className="gap-2"
                  disabled={isNextDisabled || submitting}
                  onClick={async () => {
                    try {
                      setSubmitting(true);
                      await createAgent(data);
                      await saveBrandProfile(wizardToBrandProfile(data));
                      await triggerGeneration(nextMondayLabel());

                      toast({
                        title: "Weekly pack requested",
                        description:
                          "Brand profile saved and generation job triggered successfully."
                      });

                      window.localStorage.removeItem(STORAGE_KEY);
                      router.push("/app");
                    } catch (error) {
                      toast({
                        title: "Setup failed",
                        description:
                          error instanceof Error
                            ? error.message
                            : "Unable to complete setup right now.",
                        variant: "destructive"
                      });
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  {submitting ? "Creating..." : "Create my first weekly pack"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
