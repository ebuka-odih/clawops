import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DemoPage() {
  return (
    <section className="section-shell py-24">
      <div className="glass-panel-strong mx-auto max-w-3xl rounded-3xl p-8 text-center sm:p-10">
        <p className="text-xs uppercase tracking-[0.2em] text-muted2">Demo</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold sm:text-5xl">
          Interactive demo placeholder
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted sm:text-base">
          Use setup to experience the complete wizard and authenticated dashboard flow.
        </p>
        <div className="mt-8">
          <Link href="/setup">
            <Button className="gap-2">
              Start setup
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
