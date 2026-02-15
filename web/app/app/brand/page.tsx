"use client";

import { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { defaultBrandProfile } from "@/lib/content";
import { getBrandProfile, saveBrandProfile } from "@/lib/api";
import type { BrandProfile } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { TagInput } from "@/components/ui/tag-input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

const toneOptions = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "playful", label: "Playful" },
  { value: "technical", label: "Technical" },
  { value: "custom", label: "Custom" }
] as const;

export default function BrandPage() {
  const [profile, setProfile] = useState<BrandProfile>(defaultBrandProfile);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;

    getBrandProfile()
      .then((response) => {
        if (mounted) {
          setProfile(response);
        }
      })
      .catch(() => {
        // Keep fallback profile.
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="section-shell py-4 sm:py-6">
      <Card className="rounded-3xl">
        <CardHeader className="space-y-2">
          <CardTitle className="font-heading text-2xl">Brand profile</CardTitle>
          <p className="text-sm text-muted">Edit your BrandProfile JSON through form fields.</p>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="business_name">
                Business name
              </label>
              <Input
                id="business_name"
                value={profile.business_name}
                onChange={(event) =>
                  setProfile((prev) => ({ ...prev, business_name: event.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="niche">
                Niche
              </label>
              <Input
                id="niche"
                value={profile.niche}
                onChange={(event) => setProfile((prev) => ({ ...prev, niche: event.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="location">
              Location
            </label>
            <Input
              id="location"
              value={profile.location ?? ""}
              onChange={(event) => setProfile((prev) => ({ ...prev, location: event.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Audience</label>
            <TagInput
              value={profile.audience}
              onChange={(next) => setProfile((prev) => ({ ...prev, audience: next }))}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="tone">
              Tone
            </label>
            <select
              id="tone"
              value={profile.tone}
              onChange={(event) =>
                setProfile((prev) => ({
                  ...prev,
                  tone: event.target.value as BrandProfile["tone"]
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

          {profile.tone === "custom" ? (
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="tone_custom">
                Custom tone
              </label>
              <Textarea
                id="tone_custom"
                value={profile.tone_custom ?? ""}
                onChange={(event) =>
                  setProfile((prev) => ({ ...prev, tone_custom: event.target.value }))
                }
              />
            </div>
          ) : null}

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label className="text-sm font-medium">Offers</label>
              <Button
                size="sm"
                variant="secondary"
                className="gap-1.5"
                onClick={() =>
                  setProfile((prev) => ({
                    ...prev,
                    offers: [...prev.offers, { name: "" }]
                  }))
                }
              >
                <Plus className="h-3.5 w-3.5" />
                Add offer
              </Button>
            </div>

            {profile.offers.map((offer, idx) => (
              <div key={`${idx}-${offer.name}`} className="grid gap-2 sm:grid-cols-[1fr_160px_auto]">
                <Input
                  value={offer.name}
                  placeholder="Offer"
                  onChange={(event) =>
                    setProfile((prev) => {
                      const offers = [...prev.offers];
                      offers[idx] = { ...offers[idx], name: event.target.value };
                      return { ...prev, offers };
                    })
                  }
                />
                <Input
                  value={offer.price?.toString() ?? ""}
                  placeholder="Price"
                  onChange={(event) =>
                    setProfile((prev) => {
                      const offers = [...prev.offers];
                      offers[idx] = {
                        ...offers[idx],
                        price: event.target.value ? Number(event.target.value) : undefined
                      };
                      return { ...prev, offers };
                    })
                  }
                />
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label="Remove offer"
                  onClick={() =>
                    setProfile((prev) => ({
                      ...prev,
                      offers: prev.offers.filter((_, offerIdx) => offerIdx !== idx)
                    }))
                  }
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Do not say</label>
            <TagInput
              value={profile.do_not_say}
              onChange={(next) => setProfile((prev) => ({ ...prev, do_not_say: next }))}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="instagram">
                Instagram
              </label>
              <Input
                id="instagram"
                value={profile.links.instagram ?? ""}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    links: { ...prev.links, instagram: event.target.value }
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="website">
                Website
              </label>
              <Input
                id="website"
                value={profile.links.website ?? ""}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    links: { ...prev.links, website: event.target.value }
                  }))
                }
              />
            </div>
          </div>

          <div className="pt-2">
            <Button
              className="gap-2"
              disabled={saving}
              onClick={async () => {
                try {
                  setSaving(true);
                  await saveBrandProfile(profile);
                  toast({
                    title: "Brand profile saved",
                    description: "Changes persisted successfully."
                  });
                } catch (error) {
                  toast({
                    title: "Save failed",
                    description: error instanceof Error ? error.message : "Try again later.",
                    variant: "destructive"
                  });
                } finally {
                  setSaving(false);
                }
              }}
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save profile"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
