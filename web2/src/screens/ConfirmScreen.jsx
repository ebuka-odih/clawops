import { useEffect } from 'react'
import { useFlow } from '../context/FlowContext'
import { useRouter } from '../router'

const SNAPSHOT_FIELDS = [
  ['business_name', 'Business name'],
  ['industry', 'Industry'],
  ['location', 'Location'],
  ['target_audience', 'Target audience'],
  ['core_offer', 'Core offer'],
  ['tone_guess', 'Tone'],
]

export function ConfirmScreen() {
  const { navigate } = useRouter()
  const { snapshot, analysisSignals } = useFlow()

  useEffect(() => {
    if (!snapshot) navigate('/')
  }, [navigate, snapshot])

  if (!snapshot) return null

  return (
    <main className="screen app-shell fade-in-up">
      <section className="panel snapshot-card">
        <h2>Here’s what I understood</h2>

        <div className="snapshot-grid">
          {SNAPSHOT_FIELDS.map(([key, label]) => (
            <article key={key} className="snapshot-item">
              <p className="snapshot-label">{label}</p>
              <p>{snapshot[key]}</p>
            </article>
          ))}
        </div>

        {analysisSignals && (
          <div className="signals-card">
            <p className="snapshot-label">Source signals</p>
            <p>{analysisSignals.summary || 'Signals extracted from your input source.'}</p>
            {analysisSignals.sourceType && <p className="signals-meta">Input type: {analysisSignals.sourceType}</p>}
            {analysisSignals.profileHandle && <p className="signals-meta">Handle: @{analysisSignals.profileHandle}</p>}
          </div>
        )}

        <div className="snapshot-actions">
          <button type="button" className="btn btn-primary" onClick={() => navigate('/refine')}>
            Yes, continue
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/refine?mode=edit_first')}
          >
            Edit details
          </button>
        </div>
      </section>
    </main>
  )
}
