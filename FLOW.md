# AI Business Profile Curator (Laravel 12 + Laravel AI SDK) — Blueprint

## 0) Product Summary

You are building a platform that:
1) Collects structured business profile data from business owners via an AI-guided onboarding.
2) Enriches it using authenticated sources (OAuth), uploads, and (optionally) search APIs.
3) Produces a verified, publishable business profile.
4) After profile completion, runs a projection/insights phase (growth ideas, content plan, SEO summary, competitor snapshot) in stages.

Core constraint: avoid brittle scraping (especially Instagram/Facebook). Prefer:
- OAuth / official APIs
- owner-provided answers
- media uploads (screenshots, menus, flyers)
- third-party search APIs only as fallback

---

## 1) System Architecture

### 1.1 Components
- Laravel API + Web UI (Inertia/React or Blade)
- Laravel AI SDK Agents:
  - OnboardingOrchestratorAgent (conversational; manages stages)
  - BusinessProfileNormalizerAgent (structured output)
  - BusinessProfileVerifierAgent (checks completeness & contradictions)
  - EnrichmentAgent (uses tools: places/search/website fetch)
  - ProjectionAgent (post-onboarding insights in stages)
- Optional: Queue for heavy steps (enrichment, projection) to reduce latency.

### 1.2 Storage
- Business data tables (your app)
- AI SDK conversation tables (provided by AI SDK migrations):
  - agent_conversations
  - agent_conversation_messages
- Files: S3/local for uploads (menus, screenshots, documents)

---

## 2) UX: Stage-Based Onboarding Flow

### Overview
The onboarding is a conversation (chat UI) with quick chips + minimal forms.
The agent asks only what’s missing, persists context, and supports resume.

Stages:
- Stage A — Business Identity & Contact (required)
- Stage B — Location & Operating Details (required)
- Stage C — Offerings (services/products/menu) (required)
- Stage D — Social Proof (photos, reviews, links) (optional but recommended)
- Stage E — OAuth Connections (optional; Instagram/Facebook/Google Business etc.)
- Stage F — Verification & Publish (required)
- Stage G — Projection/Insights (post-publish; staged outputs)

Key behavior:
- Always start with business questions FIRST.
- Only after profile is complete, move to projections.

### Stage A — Business Identity & Contact
Ask:
- Business name (legal + display)
- Primary category + secondary categories
- Description (short & long)
- Phone(s), email, WhatsApp
- Owner/manager name (optional)
- Brand tone (formal/friendly/luxury/youthful)

### Stage B — Location & Operating Details
Ask:
- City, address, landmark, service area radius (if mobile)
- Hours by day
- Booking method (walk-in / call / DM / website)
- Price range indicator (₦) + typical ticket size
- Payment methods

### Stage C — Offerings
Ask:
- Services list (with prices if possible)
- Or products list
- For restaurants: cuisine, menu items, delivery availability
- Unique selling points

### Stage D — Social Proof (Uploads + Links)
Ask:
- Photos/videos (upload)
- Menu/price list (upload)
- Certifications/licenses (optional)
- Website link
- Instagram/TikTok link (link only; do NOT scrape)
- Existing Google Maps link (if they have it)

### Stage E — OAuth Connections (Optional)
Offer:
- Connect Google Business / Google Places (where available)
- Connect Instagram / Facebook (only via official methods / user data they authorize)
If user declines, proceed without it.

### Stage F — Verification & Publish
Agent produces:
- Draft profile (structured)
- “Missing fields” list
- Conflicts list (e.g., address differs from upload)
User confirms/edit.
Then publish.

### Stage G — Projection/Insights (Staged)
After publish, ask permission to run projections.
Outputs in stages:
- G1: Quick wins checklist (7 days)
- G2: Content calendar (14–30 days)
- G3: SEO snippet + keywords (local)
- G4: Competitive positioning summary (if search enabled)
- G5: Pricing suggestions (if enough data)

---

## 3) Data Model (App Tables)

### 3.1 Tables
- businesses
- business_profiles
- business_locations
- business_hours
- business_offerings
- business_media
- business_verifications
- business_oauth_accounts
- onboarding_sessions

### 3.2 Minimal Schema (SQL-ish)
- businesses:
  - id, owner_user_id, status(draft/published), created_at, updated_at

- onboarding_sessions:
  - id
  - business_id
  - ai_conversation_id (string/uuid from AI SDK response)
  - stage (enum: A,B,C,D,E,F,G)
  - stage_state (json)  // micro-state, progress, pending questions
  - completion_score (int 0-100)
  - last_activity_at

- business_profiles:
  - business_id (pk/fk)
  - display_name
  - legal_name
  - category_primary
  - categories_secondary (json)
  - description_short
  - description_long
  - phone (json)
  - email
  - whatsapp
  - website
  - price_band
  - payment_methods (json)
  - booking_methods (json)
  - brand_tone
  - status(draft/verified/published)

- business_locations:
  - business_id
  - address
  - city
  - state
  - country
  - landmark
  - lat
  - lng
  - service_area_km

- business_hours:
  - business_id
  - day_of_week (0-6)
  - opens_at
  - closes_at
  - is_closed (bool)

- business_offerings:
  - id
  - business_id
  - type(service/product/menu_item)
  - name
  - description
  - price_min
  - price_max
  - currency (default NGN)
  - tags (json)

- business_media:
  - id
  - business_id
  - type(photo/video/document)
  - path
  - source(upload/oauth/url)
  - meta (json)

- business_oauth_accounts:
  - id
  - business_id
  - provider (instagram/facebook/google)
  - provider_user_id
  - access_token (encrypted)
  - refresh_token (encrypted)
  - scopes (json)
  - expires_at
  - meta (json)

- business_verifications:
  - business_id
  - completeness_report (json)
  - conflicts_report (json)
  - verified_at
  - verified_by_user_id

---

## 4) Laravel AI SDK: Agent Design

### 4.1 Core Pattern: Conversational + RemembersConversations
Use Laravel AI SDK conversation persistence so onboarding can resume:
- Start: (new Agent)->forUser($user)->prompt(...)
- Resume: (new Agent)->continue($conversationId, as: $user)->prompt(...)
AI SDK stores to agent_conversations tables.

Reference behavior from docs:
- `RemembersConversations` auto-loads and stores messages
- `forUser` returns response with `conversationId`
- `continue` resumes by `conversationId`

### 4.2 Agents
1) OnboardingOrchestratorAgent (Conversational)
Purpose:
- Conduct the interview
- Maintain stage logic
- Decide next question(s)
- Trigger normalizer/verifier when a stage is “done”

2) BusinessProfileNormalizerAgent (Structured Output)
Purpose:
- Transform chat answers + uploads + oauth data into canonical schema JSON
- Always produce `business_profile_draft` JSON

3) BusinessProfileVerifierAgent (Structured Output)
Purpose:
- Evaluate completeness (required fields)
- Detect contradictions
- Provide “ask these questions next” list

4) EnrichmentAgent (Tools)
Purpose:
- If user provides website or wants enrichment:
  - fetch website (tool)
  - search business name + city (tool)
  - suggest missing items
NOTE: Keep it optional and user-consented.

5) ProjectionAgent (Structured Output)
Purpose:
- Generate staged outputs after publish:
  - quick wins
  - content plan
  - seo text
  - competitor snapshot (if search enabled)

---

## 5) Tooling Strategy (No brittle scraping)

### 5.1 First-party / User-provided
- Chat answers (most reliable)
- Uploads: menu screenshots, flyers, price list PDFs
- OAuth: connect official providers if available and consented

### 5.2 Optional 3rd-party Search API (Fallback)
Abstract behind an interface:
- SearchWebTool (query -> top results snippets)
- FetchUrlTool (url -> extracted text)
- PlacesLookupTool (name + city -> candidate matches)

Implementation detail:
- DO NOT hardcode provider-specific APIs inside the agent.
- Provide tools that return normalized JSON and keep provider logic server-side.

---

## 6) Stage Machine Spec (JSON)

```json
{
  "onboarding": {
    "stages": [
      {
        "id": "A",
        "name": "Business Identity & Contact",
        "required_fields": [
          "display_name",
          "category_primary",
          "description_short",
          "phone_or_whatsapp"
        ],
        "questions": [
          {"key":"display_name","ask":"What is your business name (the name customers see)?"},
          {"key":"category_primary","ask":"What category best describes your business?"},
          {"key":"description_short","ask":"Describe what you do in one sentence."},
          {"key":"contacts","ask":"Share your phone number and/or WhatsApp number."}
        ],
        "exit_criteria": "all required_fields present"
      },
      {
        "id": "B",
        "name": "Location & Operating Details",
        "required_fields": [
          "city",
          "address_or_service_area",
          "hours"
        ],
        "questions": [
          {"key":"city","ask":"Which city do you operate in?"},
          {"key":"address","ask":"What is your address (or nearest landmark if you prefer)?"},
          {"key":"hours","ask":"What are your opening hours (Mon–Sun)?"}
        ],
        "exit_criteria": "all required_fields present"
      },
      {
        "id": "C",
        "name": "Offerings",
        "required_fields": [
          "offerings_min_3"
        ],
        "questions": [
          {"key":"offerings","ask":"List your top services/products (at least 3). If you have prices, include them."},
          {"key":"usp","ask":"What makes you different from competitors?"}
        ],
        "exit_criteria": ">=3 offerings captured"
      },
      {
        "id": "D",
        "name": "Social Proof",
        "required_fields": [],
        "questions": [
          {"key":"media_uploads","ask":"Upload 3–10 photos or a flyer/menu (optional but recommended)."},
          {"key":"links","ask":"Share your website, Instagram, TikTok, or Google Maps link (optional)."}
        ],
        "exit_criteria": "user chooses continue"
      },
      {
        "id": "E",
        "name": "OAuth Connections",
        "required_fields": [],
        "questions": [
          {"key":"oauth","ask":"Do you want to connect any accounts (Google, Instagram, Facebook) to import verified info? (optional)"}
        ],
        "exit_criteria": "user connects or skips"
      },
      {
        "id": "F",
        "name": "Verification & Publish",
        "required_fields": [
          "user_confirmation"
        ],
        "questions": [
          {"key":"review","ask":"Here is your draft profile. What should I fix before publishing?"},
          {"key":"confirm","ask":"Confirm publish when ready."}
        ],
        "exit_criteria": "user confirms publish"
      },
      {
        "id": "G",
        "name": "Projection/Insights",
        "required_fields": [],
        "questions": [
          {"key":"insights_opt_in","ask":"Want me to generate growth insights and a content plan now?"},
          {"key":"insights_stage","ask":"Pick what you want first: Quick Wins, Content Plan, SEO, Competitors, Pricing."}
        ],
        "exit_criteria": "user receives desired outputs"
      }
    ]
  }
}

