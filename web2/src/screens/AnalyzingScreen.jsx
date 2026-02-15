import { useEffect, useMemo, useState } from 'react'
import { useFlow } from '../context/FlowContext'
import { useRouter } from '../router'

const STEPS = [
  'Extracting business signals',
  'Inferring persona and audience',
  'Generating a preview report',
]

export function AnalyzingScreen() {
  const { navigate } = useRouter()
  const { intakeInput, analyzeIntake, analysisError, analysisMode, analysisStatus } = useFlow()
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    if (!intakeInput) {
      navigate('/')
      return
    }

    let mounted = true

    const stepTimer = window.setInterval(() => {
      setActiveStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev))
    }, 850)

    const run = async () => {
      await analyzeIntake()
      if (!mounted) return
      setActiveStep(STEPS.length - 1)
      window.setTimeout(() => {
        if (mounted) navigate('/confirm')
      }, 650)
    }

    run()

    return () => {
      mounted = false
      window.clearInterval(stepTimer)
    }
  }, [analyzeIntake, intakeInput, navigate])

  const progress = useMemo(() => Math.min(100, 34 + activeStep * 33), [activeStep])

  return (
    <main className="screen app-shell centered fade-in-up">
      <section className="panel analyzing-panel">
        <p className="kicker">Analyzing your business…</p>
        <div className="pulse-loader" aria-hidden="true" />

        <ul className="steps-list">
          {STEPS.map((step, index) => (
            <li key={step} className={index <= activeStep ? 'active' : ''}>
              {step}
            </li>
          ))}
        </ul>

        {analysisStatus === 'running' && <p className="analysis-note">Processing source signals and snapshot fields.</p>}
        {analysisMode === 'openrouter_refined' && (
          <p className="analysis-note">OpenRouter refinement applied to extracted signals.</p>
        )}
        {analysisMode === 'deterministic_no_key' && (
          <p className="analysis-note">OpenRouter key missing, using deterministic extraction only.</p>
        )}
        {analysisError && <p className="analysis-error">Extraction fallback used: {analysisError}</p>}

        <div className="analysis-progress-track" aria-hidden="true">
          <div className="analysis-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </section>
    </main>
  )
}
