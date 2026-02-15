"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, PlugZap } from "lucide-react";
import { connectTelegram } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import type { WizardStepProps } from "@/components/setup/steps/types";

const cards = [
  { key: "telegram", label: "Telegram", state: "enabled" },
  { key: "whatsapp", label: "WhatsApp", state: "coming" },
  { key: "discord", label: "Discord", state: "coming" }
] as const;

export function StepConnect({ data, setData }: WizardStepProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [draftToken, setDraftToken] = useState(data.telegram_token);
  const [saving, setSaving] = useState(false);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-heading text-2xl font-semibold">Connect to your phone (optional)</h2>
        <p className="mt-1 text-sm text-muted">
          Telegram is available now. Other channels are staged for later releases.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map((card) => {
          const active = card.key === "telegram" && data.telegram_connected;

          return (
            <div
              key={card.key}
              className={cn(
                "rounded-xl border p-4",
                active
                  ? "border-emerald-400/45 bg-emerald-400/10"
                  : "border-borderGlass bg-white/[0.02]"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium text-textMain">{card.label}</p>
                {active ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                ) : card.state === "coming" ? (
                  <span className="text-xs text-muted">Coming soon</span>
                ) : (
                  <MessageCircle className="h-4 w-4 text-accent" />
                )}
              </div>

              {card.key === "telegram" ? (
                <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                  <DialogTrigger className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-borderStrong px-3 py-1.5 text-xs text-textMain transition hover:bg-white/[0.07]">
                    <PlugZap className="h-3.5 w-3.5" />
                    {data.telegram_connected ? "Reconnect" : "Connect"}
                  </DialogTrigger>

                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Paste Telegram bot token</DialogTitle>
                      <DialogDescription>
                        We send this token to backend for validation and secure storage.
                      </DialogDescription>
                    </DialogHeader>
                    <Input
                      value={draftToken}
                      onChange={(event) => setDraftToken(event.target.value)}
                      placeholder="123456:ABCDEF..."
                    />
                    <DialogFooter>
                      <DialogClose className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-white/[0.06] hover:text-textMain">
                        Cancel
                      </DialogClose>
                      <Button
                        size="sm"
                        disabled={!draftToken.trim() || saving}
                        onClick={async () => {
                          try {
                            setSaving(true);
                            await connectTelegram(draftToken.trim());
                            setData((prev) => ({
                              ...prev,
                              telegram_token: draftToken.trim(),
                              telegram_connected: true
                            }));
                            toast({
                              title: "Telegram connected",
                              description: "Bot token saved and validated."
                            });
                            setModalOpen(false);
                          } catch (error) {
                            toast({
                              title: "Connection failed",
                              description:
                                error instanceof Error
                                  ? error.message
                                  : "Unable to validate token right now.",
                              variant: "destructive"
                            });
                          } finally {
                            setSaving(false);
                          }
                        }}
                      >
                        Save token
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
