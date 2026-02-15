import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { WizardShell } from "@/components/setup/WizardShell";

export default function SetupPage() {
  return (
    <>
      <div className="section-shell py-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-borderGlass bg-white/[0.02] px-3 py-2 text-sm text-muted transition hover:text-textMain"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
      <WizardShell />
    </>
  );
}
