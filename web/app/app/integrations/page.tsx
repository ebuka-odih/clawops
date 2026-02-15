"use client";

import { useEffect, useState } from "react";
import { Copy, RefreshCw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";

const WIZARD_STORAGE_KEY = "contentclaw_wizard_state";

function generateSecret() {
  return Array.from({ length: 3 })
    .map(() => Math.random().toString(36).slice(2, 10))
    .join("-");
}

export default function IntegrationsPage() {
  const [telegramConnected, setTelegramConnected] = useState(false);
  const [secret, setSecret] = useState(generateSecret);

  useEffect(() => {
    const raw = window.localStorage.getItem(WIZARD_STORAGE_KEY);
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as { telegram_connected?: boolean };
      setTelegramConnected(Boolean(parsed.telegram_connected));
    } catch {
      // ignore corrupted local state
    }
  }, []);

  return (
    <section className="section-shell py-4 sm:py-6">
      <Card className="rounded-3xl">
        <CardHeader className="space-y-2">
          <CardTitle className="font-heading text-2xl">Integrations</CardTitle>
          <p className="text-sm text-muted">Manage Telegram connectivity and webhook key rotation.</p>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="rounded-xl border border-borderGlass bg-white/[0.02] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-borderStrong bg-white/[0.03]">
                  <Send className="h-4 w-4 text-accent" />
                </span>
                <div>
                  <p className="font-medium text-textMain">Telegram</p>
                  <p className="text-xs text-muted">Primary delivery channel</p>
                </div>
              </div>
              <Badge
                className={
                  telegramConnected
                    ? "border-emerald-400/45 bg-emerald-400/10 text-emerald-200"
                    : "border-amber-400/45 bg-amber-400/10 text-amber-200"
                }
              >
                {telegramConnected ? "Connected" : "Not connected"}
              </Badge>
            </div>
          </div>

          <div className="rounded-xl border border-borderGlass bg-white/[0.02] p-4">
            <p className="text-sm font-medium text-textMain">Webhook secret key</p>
            <p className="mt-2 rounded-lg border border-borderGlass bg-black/30 px-3 py-2 font-mono text-xs text-muted">
              {secret}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="gap-1.5"
                onClick={async () => {
                  await navigator.clipboard.writeText(secret);
                  toast({ title: "Copied", description: "Webhook key copied to clipboard." });
                }}
              >
                <Copy className="h-3.5 w-3.5" />
                Copy
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="gap-1.5"
                onClick={() => {
                  setSecret(generateSecret());
                  toast({ title: "Key rotated", description: "New webhook secret generated." });
                }}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Rotate key
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
