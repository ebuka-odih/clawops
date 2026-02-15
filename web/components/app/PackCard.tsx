import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusChip } from "@/components/app/StatusChip";
import { dateLabel } from "@/lib/utils";
import type { ContentPack } from "@/lib/types";

type PackCardProps = {
  pack: ContentPack;
};

export function PackCard({ pack }: PackCardProps) {
  const posts = pack.assets.captions.length;
  const scripts = pack.assets.reels_scripts.length;

  return (
    <Card className="transition hover:border-borderStrong hover:shadow-ringGlow">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div className="space-y-1">
          <CardTitle className="text-lg">Week of {dateLabel(pack.week_of)}</CardTitle>
          <p className="text-xs uppercase tracking-[0.18em] text-muted2">{pack.platforms.join(" • ")}</p>
        </div>
        <StatusChip status={pack.status} />
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg border border-borderGlass bg-white/[0.02] p-3">
            <p className="text-muted2">Posts</p>
            <p className="mt-1 text-lg font-semibold text-textMain">{posts}</p>
          </div>
          <div className="rounded-lg border border-borderGlass bg-white/[0.02] p-3">
            <p className="text-muted2">Scripts</p>
            <p className="mt-1 text-lg font-semibold text-textMain">{scripts}</p>
          </div>
        </div>

        <Link
          href={`/app/packs/${pack.id ?? "sample"}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition hover:text-accent2"
        >
          <Layers3 className="h-4 w-4" />
          Open pack
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}
