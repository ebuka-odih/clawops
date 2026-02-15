import { cn } from "@/lib/utils";
import type { WizardStepProps } from "@/components/setup/steps/types";
import type { WizardData } from "@/lib/types";

const options: Array<{
  value: WizardData["focuses"][number];
  label: string;
  hint: string;
}> = [
  {
    value: "weekly_packs",
    label: "Weekly packs",
    hint: "Generate complete weekly distribution plans"
  },
  {
    value: "repurpose",
    label: "Repurpose",
    hint: "Transform existing content into fresh formats"
  },
  {
    value: "promo_campaigns",
    label: "Promo campaigns",
    hint: "Build focused push campaigns with clear CTAs"
  }
];

export function StepFocus({ data, setData }: WizardStepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-heading text-2xl font-semibold">What will it help you with?</h2>
        <p className="mt-1 text-sm text-muted">Single focus: Content. Choose your active modules.</p>
      </div>

      <div className="space-y-3">
        {options.map((option) => {
          const checked = data.focuses.includes(option.value);

          return (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition",
                checked
                  ? "border-accent/60 bg-accent/10"
                  : "border-borderGlass bg-white/[0.02] hover:border-borderStrong"
              )}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={(event) => {
                  setData((prev) => {
                    const next = event.target.checked
                      ? [...prev.focuses, option.value]
                      : prev.focuses.filter((item) => item !== option.value);

                    return {
                      ...prev,
                      focuses: next
                    };
                  });
                }}
                className="mt-1 h-4 w-4 rounded border-borderGlass bg-transparent"
              />
              <span>
                <span className="block text-sm font-medium text-textMain">{option.label}</span>
                <span className="block text-xs text-muted">{option.hint}</span>
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
