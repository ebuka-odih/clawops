"use client";

import { RevealSection } from "@/components/RevealSection";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { landingCopy } from "@/lib/content";

export function UseCaseTabs() {
  const cases = landingCopy.useCases;

  return (
    <RevealSection id="use-cases" className="section-shell py-12 md:py-16">
      <div className="mx-auto max-w-6xl space-y-5">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted2">Use cases</p>
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
            Choose your operating style
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-muted sm:text-base">
            Pick your team type to see the kind of content you can get each week.
          </p>
        </div>

        <Card className="rounded-3xl">
          <CardContent>
            <Tabs defaultValue="small_business">
              <TabsList className="w-full flex-wrap gap-1">
                <TabsTrigger value="small_business">{cases.small_business.label}</TabsTrigger>
                <TabsTrigger value="creator">{cases.creator.label}</TabsTrigger>
                <TabsTrigger value="startup">{cases.startup.label}</TabsTrigger>
              </TabsList>

              <TabsContent value="small_business">
                <div className="grid gap-5 md:grid-cols-[1.35fr_1fr]">
                  <div>
                    <p className="text-sm text-muted sm:text-base">{cases.small_business.summary}</p>
                    <ol className="mt-4 space-y-3 text-sm text-muted sm:text-base">
                      {cases.small_business.tasks.map((item, idx) => (
                        <li key={item} className="flex gap-3">
                          <span className="text-accent">0{idx + 1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="rounded-2xl border border-borderGlass bg-white/[0.02] p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted2">Weekly outputs</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {cases.small_business.outputs.map((output) => (
                        <Badge key={output} className="bg-white/[0.05] text-textMain">
                          {output}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="creator">
                <div className="grid gap-5 md:grid-cols-[1.35fr_1fr]">
                  <div>
                    <p className="text-sm text-muted sm:text-base">{cases.creator.summary}</p>
                    <ol className="mt-4 space-y-3 text-sm text-muted sm:text-base">
                      {cases.creator.tasks.map((item, idx) => (
                        <li key={item} className="flex gap-3">
                          <span className="text-accent">0{idx + 1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="rounded-2xl border border-borderGlass bg-white/[0.02] p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted2">Weekly outputs</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {cases.creator.outputs.map((output) => (
                        <Badge key={output} className="bg-white/[0.05] text-textMain">
                          {output}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="startup">
                <div className="grid gap-5 md:grid-cols-[1.35fr_1fr]">
                  <div>
                    <p className="text-sm text-muted sm:text-base">{cases.startup.summary}</p>
                    <ol className="mt-4 space-y-3 text-sm text-muted sm:text-base">
                      {cases.startup.tasks.map((item, idx) => (
                        <li key={item} className="flex gap-3">
                          <span className="text-accent">0{idx + 1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="rounded-2xl border border-borderGlass bg-white/[0.02] p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted2">Weekly outputs</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {cases.startup.outputs.map((output) => (
                        <Badge key={output} className="bg-white/[0.05] text-textMain">
                          {output}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </RevealSection>
  );
}
