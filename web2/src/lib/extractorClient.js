export async function extractBusinessInput(input, options = {}) {
  const response = await fetch('/api/intake/extract', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      input,
      aiRefine: options.aiRefine ?? false,
    }),
  })

  if (!response.ok) {
    const details = await response.text().catch(() => '')
    throw new Error(`Extractor failed (${response.status}): ${details || 'unknown error'}`)
  }

  return response.json()
}

export async function fetchOnboardingFlow() {
  const response = await fetch('/api/onboarding/flow', {
    method: 'GET',
    headers: {
      accept: 'application/json',
    },
  })

  if (!response.ok) {
    const details = await response.text().catch(() => '')
    throw new Error(`Failed to load onboarding flow (${response.status}): ${details || 'unknown error'}`)
  }

  const payload = await response.json()
  return payload?.flow || null
}
