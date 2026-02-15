"use client";

import { Download, ThumbsDown, ThumbsUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { ContentPack } from "@/lib/types";

type PackTabsProps = {
  pack: ContentPack;
  notes: string;
  setNotes: (notes: string) => void;
  onApprove: () => void;
  onReject: () => void;
  actionPending?: boolean;
};

export function PackTabs({
  pack,
  notes,
  setNotes,
  onApprove,
  onReject,
  actionPending
}: PackTabsProps) {
  return (
    <Card>
      <CardContent className="space-y-6">
        <Tabs defaultValue="captions">
          <TabsList className="flex flex-wrap gap-1">
            <TabsTrigger value="captions">Captions</TabsTrigger>
            <TabsTrigger value="scripts">Reels Scripts</TabsTrigger>
            <TabsTrigger value="promo">Promo Copy</TabsTrigger>
            <TabsTrigger value="exports">Exports</TabsTrigger>
          </TabsList>

          <TabsContent value="captions" className="space-y-3">
            {pack.assets.captions.map((item) => (
              <div key={`${item.day}-${item.caption}`} className="rounded-xl border border-borderGlass bg-white/[0.02] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-muted2">{item.day}</p>
                <p className="mt-2 text-sm text-textMain sm:text-base">{item.caption}</p>
                <p className="mt-2 text-xs text-muted">{item.hashtags.join(" ")}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="scripts" className="space-y-3">
            {pack.assets.reels_scripts.map((item) => (
              <div key={item.title} className="rounded-xl border border-borderGlass bg-white/[0.02] p-4">
                <p className="font-medium text-textMain">{item.title}</p>
                <p className="mt-1 text-sm text-muted"><span className="text-textMain">Hook:</span> {item.hook}</p>
                <p className="mt-1 text-sm text-muted"><span className="text-textMain">Script:</span> {item.script}</p>
                <p className="mt-1 text-sm text-muted"><span className="text-textMain">CTA:</span> {item.cta}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="promo">
            <div className="rounded-xl border border-borderGlass bg-white/[0.02] p-4">
              <p className="font-semibold text-textMain">{pack.assets.promo_copy.headline}</p>
              <p className="mt-2 text-sm text-muted">{pack.assets.promo_copy.body}</p>
              <p className="mt-3 text-sm font-medium text-accent">{pack.assets.promo_copy.cta}</p>
            </div>
          </TabsContent>

          <TabsContent value="exports" className="space-y-3">
            <div className="rounded-xl border border-borderGlass bg-white/[0.02] p-4 text-sm text-muted">
              Export connectors are stubbed for MVP. Backend can wire document targets anytime.
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" className="gap-1.5">
                <Download className="h-3.5 w-3.5" />
                Export to Google Doc
              </Button>
              <Button variant="secondary" size="sm" className="gap-1.5">
                <Download className="h-3.5 w-3.5" />
                Download JSON
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <div className="rounded-xl border border-borderGlass bg-white/[0.02] p-4">
          <p className="text-sm font-medium text-textMain">Approval</p>
          <Textarea
            className="mt-3"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Request changes (optional)..."
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={onApprove} className="gap-1.5" disabled={actionPending}>
              <ThumbsUp className="h-3.5 w-3.5" />
              Approve
            </Button>
            <Button
              onClick={onReject}
              variant="destructive"
              className="gap-1.5"
              disabled={actionPending}
            >
              <ThumbsDown className="h-3.5 w-3.5" />
              Request changes
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
