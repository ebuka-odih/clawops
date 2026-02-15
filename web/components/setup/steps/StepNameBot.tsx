import { Input } from "@/components/ui/input";
import type { WizardStepProps } from "@/components/setup/steps/types";

const suggestions = ["Onyx", "Cosmo", "Nimbus"];

export function StepNameBot({ data, setData }: WizardStepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-heading text-2xl font-semibold">Name your bot</h2>
        <p className="mt-1 text-sm text-muted">Pick a short identity users can remember.</p>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium text-textMain" htmlFor="agent_name">
          Agent name
        </label>
        <Input
          id="agent_name"
          value={data.agent_name}
          onChange={(event) =>
            setData((prev) => ({
              ...prev,
              agent_name: event.target.value
            }))
          }
          placeholder="e.g. Onyx"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() =>
              setData((prev) => ({
                ...prev,
                agent_name: item
              }))
            }
            className="rounded-full border border-borderStrong bg-white/[0.03] px-3 py-1.5 text-xs text-muted transition hover:text-textMain"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
