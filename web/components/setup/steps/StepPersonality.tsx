import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { AgentPersona } from "@/lib/types";
import type { WizardStepProps } from "@/components/setup/steps/types";

const personas: Array<{ value: AgentPersona; label: string; hint: string }> = [
  { value: "professional", label: "Professional", hint: "Structured, concise, strategic" },
  { value: "friendly", label: "Friendly & Warm", hint: "Conversational and approachable" },
  { value: "playful", label: "Witty & Playful", hint: "Energetic with light humor" },
  { value: "technical", label: "Technical", hint: "Clear framework-led output" },
  { value: "custom", label: "Write your own", hint: "Define your own prompt style" }
];

export function StepPersonality({ data, setData }: WizardStepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-heading text-2xl font-semibold">Pick the personality</h2>
        <p className="mt-1 text-sm text-muted">Set how the agent sounds before it writes.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {personas.map((persona) => {
          const active = data.agent_persona === persona.value;

          return (
            <button
              key={persona.value}
              type="button"
              onClick={() =>
                setData((prev) => ({
                  ...prev,
                  agent_persona: persona.value
                }))
              }
              className={cn(
                "rounded-xl border p-4 text-left transition",
                active
                  ? "border-accent/60 bg-accent/10 shadow-ringGlow"
                  : "border-borderGlass bg-white/[0.02] hover:border-borderStrong"
              )}
            >
              <p className="font-medium text-textMain">{persona.label}</p>
              <p className="mt-1 text-xs text-muted">{persona.hint}</p>
            </button>
          );
        })}
      </div>

      {data.agent_persona === "custom" ? (
        <div className="space-y-2">
          <label className="text-sm font-medium text-textMain" htmlFor="custom_persona">
            Custom persona instructions
          </label>
          <Textarea
            id="custom_persona"
            placeholder="Describe voice, tone, and output constraints"
            value={data.custom_persona}
            onChange={(event) =>
              setData((prev) => ({
                ...prev,
                custom_persona: event.target.value
              }))
            }
          />
        </div>
      ) : null}
    </div>
  );
}
