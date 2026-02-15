export const PLACEHOLDER_ROTATION = [
  "We're a law firm helping startups with contracts...",
  'Paste your Instagram link...',
  'Paste your website link...',
]

export const INTAKE_EXAMPLES = [
  'We do home cleaning in Berlin for busy professionals.',
  'https://instagram.com/divinecuts',
  'https://examplelawfirm.com',
]

export const PROGRESS_STOPS = [0, 25, 50, 75, 100]

export const LEGACY_DEFAULTS = {
  q_ideal_customer: 'Decision-makers looking for outcomes',
  q_top_offer: 'Primary flagship offer',
  q_contact: 'Call',
}

export const PROJECTION_DEFAULT = 'Quick Wins'

export const DEFAULT_ONBOARDING_FLOW = {
  flow_version: 1,
  projection_default: PROJECTION_DEFAULT,
  stages: [
    { id: 'A', name: 'Business Identity & Contact', required: true },
    { id: 'B', name: 'Location & Operating Details', required: true },
    { id: 'C', name: 'Offerings', required: true },
    { id: 'D', name: 'Social Proof', required: false },
    { id: 'E', name: 'OAuth Connections', required: false },
    { id: 'F', name: 'Verification & Publish', required: true },
    { id: 'G', name: 'Projection/Insights', required: false },
  ],
  questions: [
    {
      id: 'q_business_name',
      stage: 'A',
      required: true,
      prompt: 'What business name should customers see?',
      input: { type: 'text', placeholder: 'e.g., Divine Cuts Studio' },
      progressTo: 16,
    },
    {
      id: 'q_category_primary',
      stage: 'A',
      required: true,
      prompt: 'What category best describes your business?',
      input: {
        type: 'select',
        options: ['Home Services', 'Legal Services', 'Beauty & Wellness', 'Marketing Services', 'Software', 'Other'],
      },
      progressTo: 24,
    },
    {
      id: 'q_description_short',
      stage: 'A',
      required: true,
      prompt: 'Describe what you do in one sentence.',
      input: {
        type: 'text',
        placeholder: 'e.g., We help busy homeowners keep spotless apartments every week.',
      },
      progressTo: 32,
    },
    {
      id: 'q_contact_primary',
      stage: 'A',
      required: true,
      prompt: 'Share your best contact (phone, WhatsApp, or email).',
      input: { type: 'text', placeholder: 'e.g., +234-801-234-5678 or hello@brand.com' },
      progressTo: 40,
    },
    {
      id: 'q_city',
      stage: 'B',
      required: true,
      prompt: 'Which city do you operate in?',
      input: { type: 'text', placeholder: 'e.g., Lagos' },
      progressTo: 46,
    },
    {
      id: 'q_address_or_service_area',
      stage: 'B',
      required: true,
      prompt: 'What is your address or service area?',
      input: { type: 'text', placeholder: 'e.g., Lekki, Victoria Island, and Ikoyi' },
      progressTo: 52,
    },
    {
      id: 'q_hours',
      stage: 'B',
      required: true,
      prompt: 'What are your opening hours?',
      input: { type: 'text', placeholder: 'e.g., Mon-Sat 9am-7pm' },
      progressTo: 58,
    },
    {
      id: 'q_top_offerings',
      stage: 'C',
      required: true,
      prompt: 'List your top offerings (at least 3, include prices if possible).',
      input: { type: 'text', placeholder: 'e.g., Haircut, Beard Trim, Home Service Haircut' },
      progressTo: 66,
    },
    {
      id: 'q_differentiator',
      stage: 'C',
      required: true,
      prompt: 'What makes you different from competitors?',
      input: { type: 'text', placeholder: 'e.g., 90-minute response time with trained professionals' },
      progressTo: 74,
    },
    {
      id: 'q_goal',
      stage: 'C',
      required: true,
      prompt: 'What is your main growth goal right now?',
      input: { type: 'select', options: ['Get more leads', 'Close more sales', 'Build trust', 'Promote an offer'] },
      progressTo: 80,
    },
    {
      id: 'q_social_links',
      stage: 'D',
      required: false,
      prompt: 'Optional: share website, Instagram, TikTok, or Maps links.',
      input: { type: 'text', placeholder: 'e.g., https://yourdomain.com https://instagram.com/yourbrand' },
      progressTo: 84,
    },
    {
      id: 'q_oauth_connect',
      stage: 'E',
      required: false,
      prompt: 'Optional: connect OAuth providers for verified enrichment?',
      input: { type: 'select', options: ['Skip for now', 'Connect Google later', 'Connect Instagram/Facebook later'] },
      progressTo: 88,
    },
    {
      id: 'q_publish_confirm',
      stage: 'F',
      required: true,
      prompt: 'Your draft profile is ready. Publish now?',
      input: { type: 'select', options: ['Publish now', 'Need edits first'] },
      progressTo: 95,
    },
    {
      id: 'q_projection_focus',
      stage: 'G',
      required: false,
      prompt: 'Optional: choose your first projection output.',
      input: { type: 'select', options: ['Quick Wins', 'Content Plan', 'SEO', 'Competitors', 'Pricing'] },
      progressTo: 100,
    },
  ],
}

export const ONBOARDING_STAGES = DEFAULT_ONBOARDING_FLOW.stages
export const ONBOARDING_QUESTIONS = DEFAULT_ONBOARDING_FLOW.questions
export const GUIDED_QUESTIONS = DEFAULT_ONBOARDING_FLOW.questions

function sanitizeQuestion(question) {
  if (!question || typeof question !== 'object') return null
  if (!question.id || !question.stage || !question.prompt) return null

  const inputType = question?.input?.type === 'select' ? 'select' : 'text'

  return {
    id: String(question.id),
    stage: String(question.stage),
    required: Boolean(question.required),
    prompt: String(question.prompt),
    input: inputType === 'select'
      ? {
          type: 'select',
          options: Array.isArray(question.input?.options) ? question.input.options.map(String) : [],
        }
      : {
          type: 'text',
          placeholder: typeof question.input?.placeholder === 'string' ? question.input.placeholder : '',
        },
    progressTo: Number.isFinite(Number(question.progressTo)) ? Number(question.progressTo) : 100,
  }
}

export function resolveOnboardingFlow(flow) {
  if (!flow || typeof flow !== 'object') return DEFAULT_ONBOARDING_FLOW

  const stages = Array.isArray(flow.stages)
    ? flow.stages
        .filter((stage) => stage && stage.id && stage.name)
        .map((stage) => ({ id: String(stage.id), name: String(stage.name), required: Boolean(stage.required) }))
    : []

  const questions = Array.isArray(flow.questions) ? flow.questions.map(sanitizeQuestion).filter(Boolean) : []

  if (stages.length === 0 || questions.length === 0) {
    return DEFAULT_ONBOARDING_FLOW
  }

  return {
    flow_version: Number.isFinite(Number(flow.flow_version)) ? Number(flow.flow_version) : DEFAULT_ONBOARDING_FLOW.flow_version,
    projection_default:
      typeof flow.projection_default === 'string' && flow.projection_default.trim()
        ? flow.projection_default.trim()
        : DEFAULT_ONBOARDING_FLOW.projection_default,
    stages,
    questions,
  }
}

function getQuestions(flow) {
  return resolveOnboardingFlow(flow).questions
}

function getStages(flow) {
  return resolveOnboardingFlow(flow).stages
}

export function getRequiredQuestionIds(flow) {
  return getQuestions(flow).filter((question) => question.required).map((question) => question.id)
}

export function isPublishConfirmed(answers = {}) {
  return answers.q_publish_confirm === 'Publish now'
}

export function getCompletionStats(answers = {}, flow) {
  const requiredIds = getRequiredQuestionIds(flow)
  const answeredRequired = requiredIds.filter((id) => Boolean(answers[id])).length
  const requiredComplete = answeredRequired === requiredIds.length

  return {
    answeredRequired,
    requiredTotal: requiredIds.length,
    requiredComplete,
    canGenerateReport: requiredComplete && isPublishConfirmed(answers),
  }
}

export function getNextQuestion(answers = {}, flow) {
  const questions = getQuestions(flow)
  const nextRequired = questions.find((question) => question.required && !answers[question.id])
  if (nextRequired) return nextRequired

  return questions.find((question) => !answers[question.id]) || null
}

export function getOnboardingStageStatus(answers = {}, flow) {
  const stages = getStages(flow)
  const questions = getQuestions(flow)

  return stages.map((stage) => {
    const stageQuestions = questions.filter((question) => question.stage === stage.id)
    const answered = stageQuestions.filter((question) => Boolean(answers[question.id])).length
    const total = stageQuestions.length
    const publishBlocked = stage.id === 'F' && answers.q_publish_confirm && !isPublishConfirmed(answers)
    const complete = total > 0 && answered === total && !publishBlocked
    const requiredIncomplete =
      stage.required && (stageQuestions.some((question) => question.required && !answers[question.id]) || publishBlocked)

    return {
      ...stage,
      answered,
      total,
      complete,
      requiredIncomplete,
    }
  })
}

export function getProgressValue(answers = {}, flow) {
  const answeredQuestions = getQuestions(flow).filter((question) => Boolean(answers[question.id]))
  if (answeredQuestions.length === 0) return 10
  return answeredQuestions[answeredQuestions.length - 1].progressTo
}
