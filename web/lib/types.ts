export type BrandTone =
  | "professional"
  | "friendly"
  | "playful"
  | "technical"
  | "custom";

export type BrandProfile = {
  schema_version: 1;
  business_name: string;
  niche: string;
  location?: string;
  audience: string[];
  tone: BrandTone;
  tone_custom?: string;
  offers: { name: string; price?: number }[];
  do_not_say: string[];
  links: { instagram?: string; website?: string };
};

export type ContentPack = {
  schema_version: 1;
  id?: string;
  week_of: string;
  platforms: string[];
  assets: {
    captions: { day: string; caption: string; hashtags: string[] }[];
    reels_scripts: { title: string; hook: string; script: string; cta: string }[];
    promo_copy: { headline: string; body: string; cta: string };
  };
  meta: { model?: string; cost_estimate?: number; generated_at: string };
  status: "generating" | "draft" | "approved" | "rejected";
};

export type AgentPersona =
  | "professional"
  | "friendly"
  | "playful"
  | "technical"
  | "custom";

export type WizardData = {
  agent_name: string;
  agent_persona: AgentPersona;
  custom_persona: string;
  focuses: Array<"weekly_packs" | "repurpose" | "promo_campaigns">;
  telegram_token: string;
  telegram_connected: boolean;
  brand: {
    business_name: string;
    niche: string;
    location: string;
    audience: string[];
    tone: BrandTone;
    tone_custom: string;
    offers: { name: string; price: string }[];
    do_not_say: string[];
    links: { instagram: string; website: string };
  };
};
