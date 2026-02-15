


# Content Agent SaaS UI Build Spec for Codex

Goal: Rebuild the *visual + interaction style* of ampere.sh (dark + purple glow + glass + smooth motion + setup wizard), but the product is **content distribution**: weekly content packs, repurposing, approvals, exports.  
Do **NOT** copy ampere.sh code/assets. Recreate the design system + layout patterns.

This build is UI-first, with a clean contract to a Laravel API + an OpenClaw runtime (agent service). OpenClaw commonly integrates with chat channels like Telegram in typical setups, so the UI should support “connect Telegram” as the first integration. :contentReference[oaicite:0]{index=0}

---

## 0) Tech Stack (Frontend)

Implement as **Next.js (App Router) + TailwindCSS + shadcn/ui + Framer Motion**.

- Next.js 14+ (app router)
- TailwindCSS
- shadcn/ui components (Button, Card, Tabs, Input, Dialog, Toast, Progress)
- Framer Motion for:
  - scroll reveal
  - wizard transitions
  - subtle background “breathing” glow
- Optional: lucide-react icons
- Use CSS variables for theme tokens.

> Backend is separate Laravel API. Frontend calls it via REST.

---

## 1) App Routes

### Public
- `/` Landing page (marketing)
- `/setup` Setup wizard (5 steps)
- `/login` (simple auth placeholder)
- `/demo` (optional placeholder)

### Authenticated App
- `/app` Dashboard (this week’s pack + quick actions)
- `/app/packs` Packs list
- `/app/packs/[id]` Pack details + approvals + export
- `/app/brand` Brand profile editor
- `/app/integrations` Telegram connection status + webhook key
- `/app/settings` (optional)

Routing note:
- Implement a light auth guard (mock token in localStorage for MVP).

---

## 2) Visual Design System (Ampere-like)

### Theme tokens (CSS variables)
Set these in `globals.css`:

- `--bg: #050509` (near-black base)
- `--surface: rgba(255,255,255,0.04)` (glass surface)
- `--surface-2: rgba(255,255,255,0.06)`
- `--border: rgba(255,255,255,0.08)`
- `--border-strong: rgba(255,255,255,0.14)`
- `--text: rgba(255,255,255,0.92)`
- `--muted: rgba(255,255,255,0.56)`
- `--muted-2: rgba(255,255,255,0.40)`
- `--accent: #A855F7` (purple)
- `--accent-2: #6366F1` (indigo)
- `--danger: #EF4444`

### Background glow recipe
Create a reusable component: `GlowBackdrop`.
- Uses multiple radial gradients:
  - `radial-gradient(800px circle at 50% 30%, rgba(168,85,247,.35), transparent 60%)`
  - `radial-gradient(700px circle at 20% 60%, rgba(99,102,241,.20), transparent 55%)`
  - `radial-gradient(900px circle at 80% 55%, rgba(168,85,247,.18), transparent 60%)`
- Overlay a subtle noise texture (CSS background-image or SVG) if desired (no external images required).

### Glass components
Use:
- `backdrop-blur-xl`
- background: `--surface`
- border: `--border`
- shadow: soft `0 10px 30px rgba(0,0,0,.45)`

### Typography
- Headline: 52–64px (responsive)
- Subhead: 16–18px muted
- Body: 14–16px

---

## 3) Motion System (Framer Motion)

Implement the following patterns consistently:

### A) Background “breathing”
Animate glow opacity between `0.25 ↔ 0.40` over 10s, easeInOut, infinite.

### B) Scroll reveals (sections)
Variants:
- hidden: `{ opacity: 0, y: 18 }`
- show: `{ opacity: 1, y: 0, transition: { duration: 0.5 } }`
Use `whileInView="show"` with `viewport={{ once: true, amount: 0.2 }}`

### C) Card hover
On hover:
- `y: -4`
- border alpha increases
- subtle glow ring

### D) Wizard page transitions
Use `AnimatePresence`.
- enter: `{ opacity: 0, x: 40, scale: 0.98 }`
- center: `{ opacity: 1, x: 0, scale: 1 }`
- exit: `{ opacity: 0, x: -40, scale: 0.98 }`

---

## 4) Landing Page (`/`) — Sections & Content

### 4.1 Top nav (glass)
- Left: logo + product name (e.g., “ContentClaw” placeholder)
- Center: Features, Use Cases, FAQ
- Right: Log in, “Setup →” (primary)

### 4.2 Hero
- Headline:
  - “Your **Content Agent**, running in 60 seconds”
- Sub:
  - “Generate weekly distribution packs. Repurpose content. Approve & export — no chaos.”
- CTAs:
  - Primary: “Deploy for free”
  - Secondary: “Watch demo”
- Beneath: a glass “command bar” sample prompt:
  - “Generate 7 IG captions for my Abuja restaurant, plus 3 Reels scripts”

### 4.3 “Three steps. That’s it.”
3 glass cards:
1) Create your account
2) Set up your brand DNA
3) Get your weekly pack

### 4.4 Feature grid
6 cards (2 rows of 3 on desktop):
- Weekly Distribution Pack
- Brand Voice Memory
- Repurpose Links / Text
- Approval Workflow
- Export to Google Doc (stub)
- Telegram Delivery (connect)

### 4.5 Use cases tabs
Tabs:
- Small Business
- Creator
- Startup

Each tab shows 3 example tasks (list items with subtle numbering).

### 4.6 Bottom CTA
Headline:
- “Your agent should be running right now.”
Button:
- “Deploy your agent →”

---

## 5) Setup Wizard (`/setup`) — 5 steps (Ampere-style)

Shared layout:
- Centered glass panel
- Step indicator “01/05 … 05/05”
- Back/Next buttons bottom

### Step 1/5 — Name your bot
Fields:
- `agent_name` (input)
Suggestions chips:
- “Onyx”, “Cosmo”, “Nimbus” (placeholder)

Action:
- Next disabled until name is present.

### Step 2/5 — Pick the personality
Options (selectable cards):
- Professional (default)
- Friendly & Warm
- Witty & Playful
- Technical (for structured output)
- Write your own (textarea appears)

Persist to `agent_persona`.

### Step 3/5 — What will it help you with?
Single focus: **Content**
Sub-options (checkbox):
- Weekly packs
- Repurpose
- Promo campaigns

### Step 4/5 — Connect to your phone (optional)
Integration cards:
- Telegram (enabled)
- WhatsApp (Coming soon)
- Discord (Coming soon)

For Telegram:
- show “Connect” button → opens modal:
  - “Paste Telegram bot token”
  - On save: call backend endpoint to store token and run validation.

### Step 5/5 — Brand DNA
Form fields:
- business_name
- niche
- location (optional)
- audience (tags input)
- tone (select)
- offers (repeatable rows: name + price)
- do_not_say (tags)
- links: instagram, website

Final button:
- “Create my first weekly pack”

On submit:
- POST brand profile to backend
- Trigger pack generation job (backend → OpenClaw)

---

## 6) Auth App UI

### 6.1 Dashboard (`/app`)
Top area:
- “This week’s pack”
- Status chip: Draft / Approved / Generating
- Buttons:
  - “Generate new pack”
  - “Repurpose content”
  - “Export”

Cards:
- Pack summary (counts: posts, scripts, promos)
- Brand profile completeness
- Telegram connection status

### 6.2 Packs list (`/app/packs`)
Table or cards:
- week_of
- status
- created_at
- “Open”

### 6.3 Pack detail (`/app/packs/[id]`)
Tabs:
- Captions (list by day)
- Reels Scripts
- Promo Copy
- Exports

Approval footer:
- Approve
- Request changes (textarea)

### 6.4 Brand Profile (`/app/brand`)
Edit the BrandProfile JSON via form.

### 6.5 Integrations (`/app/integrations`)
- Telegram connected? (yes/no)
- Webhook secret key (display + copy)
- “Rotate key” button (stub)

---

## 7) Backend Contract (Laravel API)

Base URL:
- `NEXT_PUBLIC_API_BASE_URL`

Auth:
- For MVP: `Authorization: Bearer <user_token>`
- For OpenClaw service calls: `Authorization: Bearer <OPENCLAW_SERVICE_TOKEN>`

### 7.1 Brand Profile
- `GET /api/workspaces/:id/brand-profile`
- `POST /api/workspaces/:id/brand-profile`

### 7.2 Content Packs
- `POST /api/workspaces/:id/content-packs` (create / store result)
- `GET /api/workspaces/:id/content-packs` (list)
- `GET /api/content-packs/:id` (detail)
- `POST /api/content-packs/:id/approve` (approve/reject)

### 7.3 Wizard / Agent
- `POST /api/workspaces/:id/agent` (store agent_name/persona/config)
- `POST /api/workspaces/:id/integrations/telegram` (store bot token)

### 7.4 Trigger generation
- `POST /api/workspaces/:id/content-packs/generate`
Payload:
```json
{
  "week_of": "YYYY-MM-DD",
  "constraints": {
    "platforms": ["instagram", "tiktok"],
    "posts_per_week": 7,
    "include_reels": true
  }
}
````

---

## 8) Data Models (Frontend Types)

### BrandProfile

```ts
type BrandProfile = {
  schema_version: 1;
  business_name: string;
  niche: string;
  location?: string;
  audience: string[];
  tone: "professional" | "friendly" | "playful" | "technical" | "custom";
  tone_custom?: string;
  offers: { name: string; price?: number }[];
  do_not_say: string[];
  links: { instagram?: string; website?: string };
};
```

### ContentPack

```ts
type ContentPack = {
  schema_version: 1;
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
```

---

## 9) OpenClaw Integration (Agent Runtime)

OpenClaw runs as a separate service. It can connect to chat channels like Telegram in common setups; for MVP we only need Telegram connection in UI. ([YouTube][1])

### Pattern (UI-first)

1. UI triggers generation via Laravel endpoint
2. Laravel queues job and calls OpenClaw runtime
3. OpenClaw fetches BrandProfile via Laravel tool endpoint
4. OpenClaw generates ContentPack JSON
5. OpenClaw POSTs pack back to Laravel

### Tools OpenClaw can call (allowlist)

* `get_brand_profile(workspace_id)`
* `save_content_pack(workspace_id, content_pack_json)`
* `mark_pack_status(pack_id, status)`
* `notify_user(workspace_id, message)` (optional)

Security note:

* No marketplace skills in MVP.
* Tools only.
* Strict JSON schema output.

---

## 10) Acceptance Criteria (MVP)

* Landing page matches the “Ampere vibe”:

  * dark glass nav
  * purple glow hero
  * smooth scroll reveals
* Setup wizard has 5 steps and stores data locally + calls API on final step
* Dashboard can:

  * show latest pack
  * show generating/draft/approved states
  * open pack details
  * approve/reject pack
* All UI components are responsive and look good on mobile
* No external copyrighted assets copied

---

## 11) Out of Scope (MVP)

* Auto-posting to Instagram/TikTok
* “Stealth browser”
* “Connect every app”
* Payments/billing
* Full multi-tenant RBAC
* Analytics

---

## 12) Folder / Component Structure

* `app/page.tsx` (landing)
* `app/setup/page.tsx` (wizard shell)
* `app/app/page.tsx` (dashboard)
* `app/app/packs/page.tsx`
* `app/app/packs/[id]/page.tsx`
* `app/app/brand/page.tsx`
* `app/app/integrations/page.tsx`

Components:

* `components/GlowBackdrop.tsx`
* `components/GlassNavbar.tsx`
* `components/Hero.tsx`
* `components/FeatureGrid.tsx`
* `components/UseCaseTabs.tsx`
* `components/CTASection.tsx`
* `components/setup/WizardShell.tsx`
* `components/setup/steps/*`
* `components/app/PackCard.tsx`
* `components/app/PackTabs.tsx`

Utilities:

* `lib/api.ts` (fetch wrapper)
* `lib/types.ts` (BrandProfile, ContentPack)
* `lib/motion.ts` (variants)

---

## 13) Notes for Codex Build

* Prioritize **visual fidelity + motion** first.
* Use placeholder brand name “ContentClaw” (easy to rename).
* Keep all content strings in a single `content.ts` for easy rewriting.
* Ensure every page uses `GlowBackdrop` and glass panels.
* Avoid heavy images; build visuals with gradients + shapes.

END.

```
::contentReference[oaicite:2]{index=2}
```

[1]: https://www.youtube.com/watch?v=Q9wdf2zG_wo&utm_source=chatgpt.com "OpenClaw Tutorial: How to Setup The Most Powerful AI Tool I ..."





# Content Agent SaaS UI (Ampere-style) — Build Spec for Codex

Goal: Rebuild the *visual + interaction style* of ampere.sh (dark + purple glow + glass + smooth motion + setup wizard), but the product is **content distribution**: weekly content packs, repurposing, approvals, exports.  
Do **NOT** copy ampere.sh code/assets. Recreate the design system + layout patterns.

This build is UI-first, with a clean contract to a Laravel API + an OpenClaw runtime (agent service). OpenClaw commonly integrates with chat channels like Telegram in typical setups, so the UI should support “connect Telegram” as the first integration. :contentReference[oaicite:0]{index=0}

---

## 0) Tech Stack (Frontend)

Implement as **Next.js (App Router) + TailwindCSS + shadcn/ui + Framer Motion**.

- Next.js 14+ (app router)
- TailwindCSS
- shadcn/ui components (Button, Card, Tabs, Input, Dialog, Toast, Progress)
- Framer Motion for:
  - scroll reveal
  - wizard transitions
  - subtle background “breathing” glow
- Optional: lucide-react icons
- Use CSS variables for theme tokens.

> Backend is separate Laravel API. Frontend calls it via REST.

---

## 1) App Routes

### Public
- `/` Landing page (marketing)
- `/setup` Setup wizard (5 steps)
- `/login` (simple auth placeholder)
- `/demo` (optional placeholder)

### Authenticated App
- `/app` Dashboard (this week’s pack + quick actions)
- `/app/packs` Packs list
- `/app/packs/[id]` Pack details + approvals + export
- `/app/brand` Brand profile editor
- `/app/integrations` Telegram connection status + webhook key
- `/app/settings` (optional)

Routing note:
- Implement a light auth guard (mock token in localStorage for MVP).

---

## 2) Visual Design System (Ampere-like)

### Theme tokens (CSS variables)
Set these in `globals.css`:

- `--bg: #050509` (near-black base)
- `--surface: rgba(255,255,255,0.04)` (glass surface)
- `--surface-2: rgba(255,255,255,0.06)`
- `--border: rgba(255,255,255,0.08)`
- `--border-strong: rgba(255,255,255,0.14)`
- `--text: rgba(255,255,255,0.92)`
- `--muted: rgba(255,255,255,0.56)`
- `--muted-2: rgba(255,255,255,0.40)`
- `--accent: #A855F7` (purple)
- `--accent-2: #6366F1` (indigo)
- `--danger: #EF4444`

### Background glow recipe
Create a reusable component: `GlowBackdrop`.
- Uses multiple radial gradients:
  - `radial-gradient(800px circle at 50% 30%, rgba(168,85,247,.35), transparent 60%)`
  - `radial-gradient(700px circle at 20% 60%, rgba(99,102,241,.20), transparent 55%)`
  - `radial-gradient(900px circle at 80% 55%, rgba(168,85,247,.18), transparent 60%)`
- Overlay a subtle noise texture (CSS background-image or SVG) if desired (no external images required).

### Glass components
Use:
- `backdrop-blur-xl`
- background: `--surface`
- border: `--border`
- shadow: soft `0 10px 30px rgba(0,0,0,.45)`

### Typography
- Headline: 52–64px (responsive)
- Subhead: 16–18px muted
- Body: 14–16px

---

## 3) Motion System (Framer Motion)

Implement the following patterns consistently:

### A) Background “breathing”
Animate glow opacity between `0.25 ↔ 0.40` over 10s, easeInOut, infinite.

### B) Scroll reveals (sections)
Variants:
- hidden: `{ opacity: 0, y: 18 }`
- show: `{ opacity: 1, y: 0, transition: { duration: 0.5 } }`
Use `whileInView="show"` with `viewport={{ once: true, amount: 0.2 }}`

### C) Card hover
On hover:
- `y: -4`
- border alpha increases
- subtle glow ring

### D) Wizard page transitions
Use `AnimatePresence`.
- enter: `{ opacity: 0, x: 40, scale: 0.98 }`
- center: `{ opacity: 1, x: 0, scale: 1 }`
- exit: `{ opacity: 0, x: -40, scale: 0.98 }`

---

## 4) Landing Page (`/`) — Sections & Content

### 4.1 Top nav (glass)
- Left: logo + product name (e.g., “ContentClaw” placeholder)
- Center: Features, Use Cases, FAQ
- Right: Log in, “Setup →” (primary)

### 4.2 Hero
- Headline:
  - “Your **Content Agent**, running in 60 seconds”
- Sub:
  - “Generate weekly distribution packs. Repurpose content. Approve & export — no chaos.”
- CTAs:
  - Primary: “Deploy for free”
  - Secondary: “Watch demo”
- Beneath: a glass “command bar” sample prompt:
  - “Generate 7 IG captions for my Abuja restaurant, plus 3 Reels scripts”

### 4.3 “Three steps. That’s it.”
3 glass cards:
1) Create your account
2) Set up your brand DNA
3) Get your weekly pack

### 4.4 Feature grid
6 cards (2 rows of 3 on desktop):
- Weekly Distribution Pack
- Brand Voice Memory
- Repurpose Links / Text
- Approval Workflow
- Export to Google Doc (stub)
- Telegram Delivery (connect)

### 4.5 Use cases tabs
Tabs:
- Small Business
- Creator
- Startup

Each tab shows 3 example tasks (list items with subtle numbering).

### 4.6 Bottom CTA
Headline:
- “Your agent should be running right now.”
Button:
- “Deploy your agent →”

---

## 5) Setup Wizard (`/setup`) — 5 steps (Ampere-style)

Shared layout:
- Centered glass panel
- Step indicator “01/05 … 05/05”
- Back/Next buttons bottom

### Step 1/5 — Name your bot
Fields:
- `agent_name` (input)
Suggestions chips:
- “Onyx”, “Cosmo”, “Nimbus” (placeholder)

Action:
- Next disabled until name is present.

### Step 2/5 — Pick the personality
Options (selectable cards):
- Professional (default)
- Friendly & Warm
- Witty & Playful
- Technical (for structured output)
- Write your own (textarea appears)

Persist to `agent_persona`.

### Step 3/5 — What will it help you with?
Single focus: **Content**
Sub-options (checkbox):
- Weekly packs
- Repurpose
- Promo campaigns

### Step 4/5 — Connect to your phone (optional)
Integration cards:
- Telegram (enabled)
- WhatsApp (Coming soon)
- Discord (Coming soon)

For Telegram:
- show “Connect” button → opens modal:
  - “Paste Telegram bot token”
  - On save: call backend endpoint to store token and run validation.

### Step 5/5 — Brand DNA
Form fields:
- business_name
- niche
- location (optional)
- audience (tags input)
- tone (select)
- offers (repeatable rows: name + price)
- do_not_say (tags)
- links: instagram, website

Final button:
- “Create my first weekly pack”

On submit:
- POST brand profile to backend
- Trigger pack generation job (backend → OpenClaw)

---

## 6) Auth App UI

### 6.1 Dashboard (`/app`)
Top area:
- “This week’s pack”
- Status chip: Draft / Approved / Generating
- Buttons:
  - “Generate new pack”
  - “Repurpose content”
  - “Export”

Cards:
- Pack summary (counts: posts, scripts, promos)
- Brand profile completeness
- Telegram connection status

### 6.2 Packs list (`/app/packs`)
Table or cards:
- week_of
- status
- created_at
- “Open”

### 6.3 Pack detail (`/app/packs/[id]`)
Tabs:
- Captions (list by day)
- Reels Scripts
- Promo Copy
- Exports

Approval footer:
- Approve
- Request changes (textarea)

### 6.4 Brand Profile (`/app/brand`)
Edit the BrandProfile JSON via form.

### 6.5 Integrations (`/app/integrations`)
- Telegram connected? (yes/no)
- Webhook secret key (display + copy)
- “Rotate key” button (stub)

---

## 7) Backend Contract (Laravel API)

Base URL:
- `NEXT_PUBLIC_API_BASE_URL`

Auth:
- For MVP: `Authorization: Bearer <user_token>`
- For OpenClaw service calls: `Authorization: Bearer <OPENCLAW_SERVICE_TOKEN>`

### 7.1 Brand Profile
- `GET /api/workspaces/:id/brand-profile`
- `POST /api/workspaces/:id/brand-profile`

### 7.2 Content Packs
- `POST /api/workspaces/:id/content-packs` (create / store result)
- `GET /api/workspaces/:id/content-packs` (list)
- `GET /api/content-packs/:id` (detail)
- `POST /api/content-packs/:id/approve` (approve/reject)

### 7.3 Wizard / Agent
- `POST /api/workspaces/:id/agent` (store agent_name/persona/config)
- `POST /api/workspaces/:id/integrations/telegram` (store bot token)

### 7.4 Trigger generation
- `POST /api/workspaces/:id/content-packs/generate`
Payload:
```json
{
  "week_of": "YYYY-MM-DD",
  "constraints": {
    "platforms": ["instagram", "tiktok"],
    "posts_per_week": 7,
    "include_reels": true
  }
}
