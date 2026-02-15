"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { listContentPacks } from "@/lib/api";
import { mockPacks } from "@/lib/content";
import type { ContentPack } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusChip } from "@/components/app/StatusChip";
import { dateLabel } from "@/lib/utils";

export default function PacksPage() {
  const [packs, setPacks] = useState<ContentPack[]>(mockPacks);

  useEffect(() => {
    let mounted = true;

    listContentPacks()
      .then((response) => {
        if (mounted && response?.length) {
          setPacks(response);
        }
      })
      .catch(() => {
        // Keep mock data.
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="section-shell py-4 sm:py-6">
      <Card className="rounded-3xl">
        <CardHeader>
          <CardTitle className="font-heading text-2xl">Packs</CardTitle>
          <p className="text-sm text-muted">Track weekly pack status, open details, and approve quickly.</p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Week of</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created at</TableHead>
                <TableHead className="text-right">Open</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {packs.map((pack) => (
                <TableRow key={pack.id ?? pack.week_of}>
                  <TableCell className="font-medium text-textMain">{dateLabel(pack.week_of)}</TableCell>
                  <TableCell>
                    <StatusChip status={pack.status} />
                  </TableCell>
                  <TableCell className="text-muted">{dateLabel(pack.meta.generated_at)}</TableCell>
                  <TableCell className="text-right">
                    <Link
                      href={`/app/packs/${pack.id ?? "sample"}`}
                      className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent2"
                    >
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  );
}
