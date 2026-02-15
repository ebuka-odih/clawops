import { getRequiredQuestionIds, LEGACY_DEFAULTS, PROJECTION_DEFAULT } from '../config'

const INDUSTRY_RULES = [
  {
    keywords: ['law', 'legal', 'attorney', 'contract'],
    industry: 'Legal Services',
    offer: 'Startup contracts, compliance, and advisory',
    tone: 'Authoritative',
    audience: 'Founders and operators that need legal clarity',
  },
  {
    keywords: ['clean', 'cleaning', 'housekeeping', 'maid'],
    industry: 'Home Services',
    offer: 'Recurring home cleaning plans',
    tone: 'Trustworthy',
    audience: 'Busy professionals and families',
  },
  {
    keywords: ['salon', 'barber', 'beauty', 'hair'],
    industry: 'Beauty & Wellness',
    offer: 'Premium appointments and styling packages',
    tone: 'Confident',
    audience: 'Style-conscious local customers',
  },
  {
    keywords: ['agency', 'marketing', 'seo', 'ads'],
    industry: 'Marketing Services',
    offer: 'Performance marketing retainers',
    tone: 'Results-driven',
    audience: 'Growth-focused business owners',
  },
  {
    keywords: ['software', 'saas', 'platform', 'app', 'ai'],
    industry: 'Software',
    offer: 'Subscription software solution',
    tone: 'Innovative',
    audience: 'Teams looking for efficiency and automation',
  },
]

const TITLE_CASE_STOPWORDS = new Set(['and', 'or', 'of', 'for', 'in', 'to', 'the'])

function toTitleCase(text) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase()
      if (index > 0 && TITLE_CASE_STOPWORDS.has(lower)) {
        return lower
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1)
    })
    .join(' ')
}

function cleanInput(raw) {
  return (raw || '').trim()
}

function parseUrlHost(input) {
  try {
    const url = new URL(input)
    return url.hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

function inferName(input) {
  const host = parseUrlHost(input)
  if (host) {
    const base = host.split('.')[0].replace(/[-_]/g, ' ')
    return toTitleCase(base)
  }

  const maybeIntro = input.match(/we\s+(?:are|do|help|run)?\s*([^.,;]+)/i)
  if (maybeIntro?.[1]) {
    const candidate = maybeIntro[1].trim().slice(0, 36)
    if (candidate.length > 3) {
      return toTitleCase(candidate)
    }
  }

  return 'Inferred Business'
}

function inferRule(source) {
  const normalized = source.toLowerCase()
  return (
    INDUSTRY_RULES.find((rule) =>
      rule.keywords.some((keyword) => normalized.includes(keyword)),
    ) || {
      industry: 'Professional Services',
      offer: 'Specialized service package',
      tone: 'Confident',
      audience: 'Decision-makers looking for outcomes',
    }
  )
}

function inferLocation(source) {
  const inPattern = source.match(/\bin\s+([A-Z][a-zA-Z\s]{2,30})/) || source.match(/\bfrom\s+([A-Z][a-zA-Z\s]{2,30})/)
  if (inPattern?.[1]) {
    return inPattern[1].trim()
  }

  const host = parseUrlHost(source)
  if (host?.includes('berlin')) return 'Berlin'
  if (host?.includes('nyc')) return 'New York'

  return 'Not specified'
}

export function buildSnapshot(intakeText) {
  const cleaned = cleanInput(intakeText)
  const rule = inferRule(cleaned)

  return {
    industry: rule.industry,
    location: inferLocation(cleaned),
    target_audience: rule.audience,
    core_offer: rule.offer,
    tone_guess: rule.tone,
    confidence: cleaned.startsWith('http') ? 0.83 : 0.74,
    business_name: inferName(cleaned),
  }
}

export function buildReport({ snapshot, guidedAnswers, extraContext, onboardingFlow }) {
  const safeIndustry = snapshot.industry || 'Professional Services'
  const safeTone = snapshot.tone_guess || 'Confident'
  const goal = guidedAnswers.q_goal || 'Get more leads'
  const idealCustomer = guidedAnswers.q_ideal_customer || snapshot.target_audience || LEGACY_DEFAULTS.q_ideal_customer
  const differentiator = guidedAnswers.q_differentiator || 'Focused expertise and dependable execution'
  const topOffer = guidedAnswers.q_top_offerings || guidedAnswers.q_top_offer || snapshot.core_offer || LEGACY_DEFAULTS.q_top_offer
  const primaryCta = guidedAnswers.q_contact_primary || guidedAnswers.q_contact || LEGACY_DEFAULTS.q_contact
  const businessName = guidedAnswers.q_business_name || snapshot.business_name || 'Inferred Business'
  const location = guidedAnswers.q_city || snapshot.location || 'your city'
  const stageGFocus = guidedAnswers.q_projection_focus || PROJECTION_DEFAULT

  const personaSummary = `${businessName} presents as a ${safeTone.toLowerCase()} ${safeIndustry.toLowerCase()} brand built for ${idealCustomer.toLowerCase()}. The messaging should center on ${differentiator.toLowerCase()} while steering users toward ${topOffer.toLowerCase()}.`

  const contextSuffix = extraContext?.trim()
    ? ` Extra context included: ${extraContext.trim().slice(0, 180)}.`
    : ''

  const requiredQuestionIds = getRequiredQuestionIds(onboardingFlow)
  const requiredAnswersComplete = requiredQuestionIds.every((id) => Boolean(guidedAnswers[id]))
  const missingRequiredFields = requiredQuestionIds.filter((id) => !guidedAnswers[id])

  const quickWins = [
    `Update your headline to state the outcome: ${topOffer}.`,
    `Pin a trust signal in every profile: certifications, before/after, or client result.`,
    `Set a response SLA under 15 minutes for inbound leads via ${primaryCta}.`,
    `Create one short proof-led post focused on "${goal}".`,
    `Track inquiries by source weekly and double down on the best channel.`,
  ]

  const contentPlan = [
    {
      day: 'Day 1',
      channel: 'Instagram/LinkedIn',
      focus: `Outcome story around ${topOffer}`,
      cta: primaryCta,
    },
    {
      day: 'Day 4',
      channel: 'Short video',
      focus: `Behind-the-scenes proof of ${differentiator.toLowerCase()}`,
      cta: primaryCta,
    },
    {
      day: 'Day 8',
      channel: 'Carousel or thread',
      focus: `Top mistakes buyers make when choosing ${safeIndustry.toLowerCase()} providers`,
      cta: primaryCta,
    },
    {
      day: 'Day 12',
      channel: 'Customer story',
      focus: `Before/after results for ${idealCustomer.toLowerCase()}`,
      cta: primaryCta,
    },
  ]

  const seoKeywords = [
    `${topOffer} in ${location}`,
    `${safeIndustry} ${location}`,
    `${businessName} ${location}`,
    `${differentiator} ${safeIndustry.toLowerCase()}`,
  ]

  const seoSnippet = `${businessName} delivers ${topOffer.toLowerCase()} for ${idealCustomer.toLowerCase()} in ${location}. Contact us via ${primaryCta} for fast response and clear outcomes.`

  const competitorSnapshot = {
    mode: 'baseline_no_search',
    summary:
      'No external competitor search is connected yet. Positioning is inferred from owner-provided inputs and extracted source signals.',
    opportunities: [
      'Lead with a specific service promise competitors rarely state clearly.',
      'Show process transparency (timeline, scope, pricing band) to reduce trust friction.',
      'Publish stronger social proof volume than local alternatives.',
    ],
  }

  const pricingSuggestions = [
    `Offer a clear entry option for first-time buyers focused on "${goal}".`,
    `Bundle add-ons around ${topOffer.toLowerCase()} to raise average order value.`,
    'Introduce tiered packages (good/better/best) to make premium selection easier.',
  ]

  return {
    persona_summary: personaSummary,
    icp_bullets: [
      `Primary segment: ${idealCustomer}`,
      `Current intent: ${goal}`,
      `Region focus: ${location}`,
      `Purchase trigger: clear outcomes and fast response`,
    ],
    pain_points: ['Unclear differentiation', 'Inconsistent lead quality', 'Slow response loops', 'Low trust before first call'],
    positioning_statement: `${businessName} helps ${idealCustomer.toLowerCase()} achieve results through ${topOffer.toLowerCase()} without the friction common in ${safeIndustry.toLowerCase()} providers.${contextSuffix}`,
    tone: safeTone,
    style: 'Direct, premium, proof-first',
    voice_rules: {
      dos: [
        'Lead with specific business outcomes',
        'Use concise, low-jargon language',
        'Reinforce trust with proof and clarity',
      ],
      donts: ['Do not over-promise timelines', 'Do not use vague claims without evidence', 'Do not bury the CTA'],
    },
    sample_assets: {
      post: {
        caption: `If ${goal.toLowerCase()} is the priority, start with one message: ${differentiator}. ${businessName} helps ${idealCustomer.toLowerCase()} turn attention into action. Reply "${primaryCta}" to start.`,
        image_prompt: `High-end social post for ${businessName}, ${safeIndustry}, dark premium gradient, outcome-focused headline`,
      },
      flyer: {
        headline: `${businessName}: ${topOffer}`,
        body: `Built for ${idealCustomer.toLowerCase()}. Built around ${differentiator.toLowerCase()}.`,
        image_prompt: `Flyer concept for ${businessName}, sleek dark UI, conversion CTA ${primaryCta}`,
      },
      lead_script: {
        text: `Thanks for reaching out. If your goal is to ${goal.toLowerCase()}, we can help with ${topOffer.toLowerCase()}. Share your timeline and I'll recommend the fastest path.`,
      },
    },
    onboarding: {
      published: guidedAnswers.q_publish_confirm === 'Publish now',
      required_answers_complete: requiredAnswersComplete,
      missing_required_fields: missingRequiredFields,
      selected_projection_focus: stageGFocus,
    },
    projections: {
      quick_wins: quickWins,
      content_plan: contentPlan,
      seo: {
        snippet: seoSnippet,
        keywords: seoKeywords,
      },
      competitors: competitorSnapshot,
      pricing_suggestions: pricingSuggestions,
    },
  }
}
