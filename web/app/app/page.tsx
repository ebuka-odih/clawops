"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FileOutput, PlusCircle, Repeat2, Send } from "lucide-react";
import { listContentPacks, triggerGeneration } from "@/lib/api";
import { mockPacks } from "@/lib/content";
import type { ContentPack } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusChip } from "@/components/app/StatusChip";
import { PackCard } from "@/components/app/PackCard";
import { toast } from "@/components/ui/use-toast";

function percentComplete(pack?: ContentPack) {
  if (!pack) {
    return 0;
  }

  const checks = [
    pack.assets.captions.length > 0,
    pack.assets.reels_scripts.length > 0,
    pack.assets.promo_copy.headline.length > 0
  ];

  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

export default function DashboardPage() {
  const [packs, setPacks] = useState<ContentPack[]>(mockPacks);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    let mounted = true;

    listContentPacks()
      .then((response) => {
        if (!mounted || !Array.isArray(response) || response.length === 0) {
          return;
        }
        setPacks(response);
      })
      .catch(() => {
        // Mock data fallback for disconnected backend state.
      });

    return () => {
      mounted = false;
    };
  }, []);

  const latestPack = packs[0];

  const summary = useMemo(() => {
    if (!latestPack) {
      return { posts: 0, scripts: 0, promos: 0 };
    }

    return {
      posts: latestPack.assets.captions.length,
      scripts: latestPack.assets.reels_scripts.length,
      promos: latestPack.assets.promo_copy.headline ? 1 : 0
    };
  }, [latestPack]);

  return (
    <section className="section-shell space-y-6 py-4 sm:py-6">
      <Card className="rounded-3xl">
        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted2">Dashboard</p>
              <h1 className="mt-1 font-heading text-3xl font-semibold">This week&apos;s pack</h1>
            </div>
            {latestPack ? <StatusChip status={latestPack.status} /> : null}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              className="gap-1.5"
              disabled={loadingAction}
              onClick={async () => {
                try {
                  setLoadingAction(true);
                  await triggerGeneration(new Date().toISOString().slice(0, 10));
                  toast({
                    title: "Generation started",
                    description: "A fresh weekly pack is being prepared."
                  });
                } catch (error) {
                  toast({
                    title: "Unable to generate",
                    description: error instanceof Error ? error.message : "Try again later.",
                    variant: "destructive"
                  });
                } finally {
                  setLoadingAction(false);
                }
              }}
            >
              <PlusCircle className="h-4 w-4" />
              Generate new pack
            </Button>
            <Button variant="secondary" className="gap-1.5">
              <Repeat2 className="h-4 w-4" />
              Repurpose content
            </Button>
            <Button variant="secondary" className="gap-1.5">
              <FileOutput className="h-4 w-4" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pack summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted">
            <p>
              Posts: <span className="text-textMain">{summary.posts}</span>
            </p>
            <p>
              Scripts: <span className="text-textMain">{summary.scripts}</span>
            </p>
            <p>
              Promos: <span className="text-textMain">{summary.promos}</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Brand completeness</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-textMain">{percentComplete(latestPack)}%</p>
            <p className="mt-2 text-sm text-muted">Core content assets generated this cycle.</p>
            <Link href="/app/brand" className="mt-3 inline-flex text-sm text-accent hover:text-accent2">
              Update brand profile
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Telegram status</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="inline-flex items-center gap-2 rounded-full border border-borderStrong px-3 py-1 text-sm">
              <Send className="h-3.5 w-3.5 text-accent" />
              Connected
            </p>
            <p className="mt-2 text-sm text-muted">Delivery channel is ready for pack handoff.</p>
            <Link href="/app/integrations" className="mt-3 inline-flex text-sm text-accent hover:text-accent2">
              Manage integrations
            </Link>
          </CardContent>
        </Card>
      </div>

      {latestPack ? (
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted2">Latest pack</p>
          <PackCard pack={latestPack} />
        </div>
      ) : null}
    </section>
  );
}
