import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TagInput } from "@/components/ui/tag-input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { WizardStepProps } from "@/components/setup/steps/types";

const toneOptions = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "playful", label: "Playful" },
  { value: "technical", label: "Technical" },
  { value: "custom", label: "Custom" }
] as const;

export function StepBrandDNA({ data, setData }: WizardStepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-heading text-2xl font-semibold">Brand DNA</h2>
        <p className="mt-1 text-sm text-muted">Final step before your first weekly pack.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="business_name">
            Business name
          </label>
          <Input
            id="business_name"
            value={data.brand.business_name}
            onChange={(event) =>
              setData((prev) => ({
                ...prev,
                brand: { ...prev.brand, business_name: event.target.value }
              }))
            }
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="niche">
            Niche
          </label>
          <Input
            id="niche"
            value={data.brand.niche}
            onChange={(event) =>
              setData((prev) => ({
                ...prev,
                brand: { ...prev.brand, niche: event.target.value }
              }))
            }
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="location">
          Location (optional)
        </label>
        <Input
          id="location"
          value={data.brand.location}
          onChange={(event) =>
            setData((prev) => ({
              ...prev,
              brand: { ...prev.brand, location: event.target.value }
            }))
          }
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Audience (tags)</label>
        <TagInput
          value={data.brand.audience}
          onChange={(next) =>
            setData((prev) => ({
              ...prev,
              brand: { ...prev.brand, audience: next }
            }))
          }
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="tone">
          Tone
        </label>
        <select
          id="tone"
          value={data.brand.tone}
          onChange={(event) =>
            setData((prev) => ({
              ...prev,
              brand: {
                ...prev.brand,
                tone: event.target.value as typeof prev.brand.tone
              }
            }))
          }
          className="h-11 w-full rounded-xl border border-borderGlass bg-white/[0.02] px-3.5 text-sm text-textMain outline-none focus:border-borderStrong focus:ring-2 focus:ring-accent/40"
        >
          {toneOptions.map((tone) => (
            <option key={tone.value} value={tone.value} className="bg-bg">
              {tone.label}
            </option>
          ))}
        </select>
      </div>

      {data.brand.tone === "custom" ? (
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="tone_custom">
            Custom tone instructions
          </label>
          <Textarea
            id="tone_custom"
            value={data.brand.tone_custom}
            onChange={(event) =>
              setData((prev) => ({
                ...prev,
                brand: { ...prev.brand, tone_custom: event.target.value }
              }))
            }
          />
        </div>
      ) : null}

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label className="text-sm font-medium">Offers</label>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            className="gap-1.5"
            onClick={() =>
              setData((prev) => ({
                ...prev,
                brand: {
                  ...prev.brand,
                  offers: [...prev.brand.offers, { name: "", price: "" }]
                }
              }))
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Add offer
          </Button>
        </div>

        {data.brand.offers.map((offer, idx) => (
          <div key={`${idx}-${offer.name}`} className="grid gap-2 sm:grid-cols-[1fr_160px_auto]">
            <Input
              placeholder="Offer name"
              value={offer.name}
              onChange={(event) =>
                setData((prev) => {
                  const nextOffers = [...prev.brand.offers];
                  nextOffers[idx] = { ...nextOffers[idx], name: event.target.value };
                  return { ...prev, brand: { ...prev.brand, offers: nextOffers } };
                })
              }
            />
            <Input
              placeholder="Price"
              value={offer.price}
              onChange={(event) =>
                setData((prev) => {
                  const nextOffers = [...prev.brand.offers];
                  nextOffers[idx] = { ...nextOffers[idx], price: event.target.value };
                  return { ...prev, brand: { ...prev.brand, offers: nextOffers } };
                })
              }
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() =>
                setData((prev) => ({
                  ...prev,
                  brand: {
                    ...prev.brand,
                    offers:
                      prev.brand.offers.length > 1
                        ? prev.brand.offers.filter((_, offerIndex) => offerIndex !== idx)
                        : prev.brand.offers
                  }
                }))
              }
              aria-label="Remove offer"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Do not say (tags)</label>
        <TagInput
          value={data.brand.do_not_say}
          onChange={(next) =>
            setData((prev) => ({
              ...prev,
              brand: { ...prev.brand, do_not_say: next }
            }))
          }
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="instagram">
            Instagram
          </label>
          <Input
            id="instagram"
            value={data.brand.links.instagram}
            onChange={(event) =>
              setData((prev) => ({
                ...prev,
                brand: {
                  ...prev.brand,
                  links: { ...prev.brand.links, instagram: event.target.value }
                }
              }))
            }
            placeholder="https://instagram.com/..."
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="website">
            Website
          </label>
          <Input
            id="website"
            value={data.brand.links.website}
            onChange={(event) =>
              setData((prev) => ({
                ...prev,
                brand: {
                  ...prev.brand,
                  links: { ...prev.brand.links, website: event.target.value }
                }
              }))
            }
            placeholder="https://example.com"
          />
        </div>
      </div>
    </div>
  );
}
