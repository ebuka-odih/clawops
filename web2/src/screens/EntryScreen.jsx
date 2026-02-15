import { useState } from 'react'
import { ChatInput } from '../components/ChatInput'
import { INTAKE_EXAMPLES, PLACEHOLDER_ROTATION } from '../config'
import { useFlow } from '../context/FlowContext'
import { useRouter } from '../router'

function classifyInput(value) {
  const raw = value.trim()
  if (!raw) return 'empty'

  const normalized = raw.startsWith('http://') || raw.startsWith('https://') ? raw : `https://${raw}`

  try {
    const parsed = new URL(normalized)
    if (parsed.hostname.includes('instagram.com')) return 'instagram'
    if (/\\./.test(parsed.hostname)) return 'url'
    return 'text'
  } catch {
    return 'text'
  }
}

export function EntryScreen() {
  const { navigate } = useRouter()
  const { submitIntake, aiRefineEnabled, setAiRefineEnabled } = useFlow()
  const [input, setInput] = useState('')

  const inputKind = classifyInput(input)

  const handleSubmit = () => {
    if (!input.trim()) return
    submitIntake(input)
    navigate('/analyze')
  }

  return (
    <main className="screen screen-entry app-shell fade-in-up">
      <section className="hero-block">
        <p className="kicker">AI Business Intelligence</p>
        <h1>Your business. Understood by AI.</h1>
        <p>Describe what you do or paste your website / Instagram link, then complete staged onboarding.</p>
      </section>

      <section className="entry-card panel">
        <ChatInput
          placeholders={PLACEHOLDER_ROTATION}
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
        />

        {inputKind !== 'empty' && (
          <p className="input-kind-note">
            {inputKind === 'instagram' &&
              'Instagram link detected: stored as reference only. No scraping is performed without OAuth.'}
            {inputKind === 'url' && 'Website URL detected: extracting title, meta description, and page signals.'}
            {inputKind === 'text' && 'Text detected: extracting business details from your description.'}
          </p>
        )}

        <label className="toggle-line">
          <input
            type="checkbox"
            checked={aiRefineEnabled}
            onChange={(event) => setAiRefineEnabled(event.target.checked)}
          />
          Use OpenRouter AI refinement (testing)
        </label>

        <div className="example-row" role="list" aria-label="Intake examples">
          {INTAKE_EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              role="listitem"
              className="example-chip"
              onClick={() => setInput(example)}
            >
              {example}
            </button>
          ))}
        </div>
      </section>

      <p className="trust-line">We generate a draft profile first, then insights after publish confirmation.</p>
    </main>
  )
}
