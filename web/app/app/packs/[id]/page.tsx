"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { approveContentPack, getContentPack } from "@/lib/api";
import { mockPacks } from "@/lib/content";
import type { ContentPack } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { StatusChip } from "@/components/app/StatusChip";
import { PackTabs } from "@/components/app/PackTabs";
import { dateLabel } from "@/lib/utils";
import { toast } from "@/components/ui/use-toast";

export default function PackDetailPage() {
  const params = useParams<{ id: string }>();
  const packId = params.id;

  const [pack, setPack] = useState<ContentPack | null>(
    mockPacks.find((item) => item.id === packId) ?? mockPacks[0]
  );
  const [notes, setNotes] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!packId || packId === "sample") {
      return;
    }

    let mounted = true;

    getContentPack(packId)
      .then((response) => {
        if (mounted) {
          setPack(response);
        }
      })
      .catch(() => {
        // Keep mock fallback.
      });

    return () => {
      mounted = false;
    };
  }, [packId]);

  const subtitle = useMemo(() => {
    if (!pack) {
      return "Pack unavailable";
    }

    return `${pack.platforms.join(" • ")} • Generated ${dateLabel(pack.meta.generated_at)}`;
  }, [pack]);

  if (!pack) {
    return (
      <section className="section-shell py-6 text-sm text-muted">
        No pack found for this id.
      </section>
    );
  }

  return (
    <section className="section-shell space-y-4 py-4 sm:py-6">
      <Link
        href="/app/packs"
        className="inline-flex items-center gap-1.5 rounded-lg border border-borderGlass bg-white/[0.02] px-3 py-2 text-sm text-muted transition hover:text-textMain"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to packs
      </Link>

      <Card className="rounded-3xl">
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="font-heading text-3xl font-semibold">Pack: Week of {dateLabel(pack.week_of)}</h1>
            <StatusChip status={pack.status} />
          </div>
          <p className="text-sm text-muted">{subtitle}</p>
        </CardContent>
      </Card>

      <PackTabs
        pack={pack}
        notes={notes}
        setNotes={setNotes}
        actionPending={pending}
        onApprove={async () => {
          try {
            setPending(true);
            if (pack.id) {
              await approveContentPack(pack.id, "approved", notes || undefined);
            }
            setPack((prev) => (prev ? { ...prev, status: "approved" } : prev));
            toast({ title: "Pack approved", description: "Status updated to approved." });
          } catch (error) {
            toast({
              title: "Approval failed",
              description: error instanceof Error ? error.message : "Try again later.",
              variant: "destructive"
            });
          } finally {
            setPending(false);
          }
        }}
        onReject={async () => {
          try {
            setPending(true);
            if (pack.id) {
              await approveContentPack(pack.id, "rejected", notes || undefined);
            }
            setPack((prev) => (prev ? { ...prev, status: "rejected" } : prev));
            toast({
              title: "Changes requested",
              description: "Pack marked as rejected with feedback."
            });
          } catch (error) {
            toast({
              title: "Update failed",
              description: error instanceof Error ? error.message : "Try again later.",
              variant: "destructive"
            });
          } finally {
            setPending(false);
          }
        }}
      />
    </section>
  );
}
