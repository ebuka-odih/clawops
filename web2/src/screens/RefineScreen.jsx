import { useEffect, useMemo, useState } from 'react'
import { ProgressMeter } from '../components/ProgressMeter'
import {
  DEFAULT_ONBOARDING_FLOW,
  getCompletionStats,
  getNextQuestion,
  getOnboardingStageStatus,
  getProgressValue,
} from '../config'
import { useFlow } from '../context/FlowContext'
import { useRouter, useSearchParams } from '../router'

function buildSnapshotFromAnswers(snapshot, answers) {
  return {
    ...(snapshot || {}),
    business_name: answers.q_business_name || snapshot?.business_name || '',
    industry: answers.q_category_primary || snapshot?.industry || '',
    location: answers.q_city || snapshot?.location || '',
    core_offer: answers.q_top_offerings || snapshot?.core_offer || '',
  }
}

export function RefineScreen() {
  const { navigate } = useRouter()
  const params = useSearchParams()
  const { snapshot, guidedAnswers, answerQuestion, updateSnapshot, generateReport, onboardingFlow, flowStatus, flowError } = useFlow()
  const flow = onboardingFlow || DEFAULT_ONBOARDING_FLOW

  const [draft, setDraft] = useState(
    snapshot || {
      business_name: '',
      industry: '',
      location: '',
      target_audience: '',
      core_offer: '',
      tone_guess: '',
    },
  )
  const [textDraft, setTextDraft] = useState('')
  const [extraContext, setExtraContext] = useState('')

  useEffect(() => {
    if (!snapshot) navigate('/')
  }, [navigate, snapshot])

  const completion = useMemo(() => getCompletionStats(guidedAnswers, flow), [flow, guidedAnswers])
  const activeQuestion = useMemo(() => getNextQuestion(guidedAnswers, flow), [flow, guidedAnswers])
  const stageStatus = useMemo(() => getOnboardingStageStatus(guidedAnswers, flow), [flow, guidedAnswers])
  const progressValue = useMemo(() => getProgressValue(guidedAnswers, flow), [flow, guidedAnswers])
  const questionPromptById = useMemo(
    () => Object.fromEntries(flow.questions.map((question) => [question.id, question.prompt])),
    [flow.questions],
  )

  if (!snapshot) return null

  const submitTextAnswer = () => {
    if (!activeQuestion || activeQuestion.input.type !== 'text') return
    if (!textDraft.trim()) return
    answerQuestion(activeQuestion.id, textDraft.trim())
    setTextDraft('')
  }

  const selectAnswer = (choice) => {
    if (!activeQuestion) return
    answerQuestion(activeQuestion.id, choice)
  }

  const saveEdits = () => {
    updateSnapshot(draft)
  }

  const skipOptionalQuestion = () => {
    if (!activeQuestion || activeQuestion.required) return
    if (activeQuestion.id === 'q_projection_focus') {
      answerQuestion(activeQuestion.id, flow.projection_default || DEFAULT_ONBOARDING_FLOW.projection_default)
      return
    }

    answerQuestion(activeQuestion.id, 'Skipped')
  }

  const handleGenerate = () => {
    const mergedSnapshot = buildSnapshotFromAnswers(draft, guidedAnswers)
    updateSnapshot(mergedSnapshot)
    generateReport(extraContext, mergedSnapshot)
    navigate('/report')
  }

  const publishPending = completion.requiredComplete && !completion.canGenerateReport

  return (
    <main className="screen app-shell fade-in-up">
      <section className="refine-head">
        <h1>Onboarding flow (Stages A-G)</h1>
        <ProgressMeter value={progressValue} label="Onboarding completion" />
        {flowStatus === 'loading' && <p className="analysis-note">Loading flow definition from backend...</p>}
        {flowStatus === 'fallback' && (
          <p className="analysis-error">
            Backend flow unavailable, using local fallback. {flowError}
          </p>
        )}
      </section>

      <section className="panel stage-summary">
        <h2>Stage tracker</h2>
        <div className="stage-list">
          {stageStatus.map((stage) => (
            <article key={stage.id} className={`stage-item ${stage.complete ? 'done' : ''}`}>
              <p className="snapshot-label">
                Stage {stage.id}: {stage.name}
              </p>
              <p className={stage.requiredIncomplete ? 'stage-alert' : 'stage-meta'}>
                {stage.answered}/{stage.total} answered
                {stage.required ? ' (required)' : ' (optional)'}
              </p>
            </article>
          ))}
        </div>
      </section>

      {params.get('mode') === 'edit_first' && (
        <section className="panel edit-panel">
          <h2>Confirm your snapshot first</h2>
          <div className="snapshot-grid">
            <label className="field-block">
              Business name
              <input
                value={draft.business_name || ''}
                onChange={(event) => setDraft((prev) => ({ ...prev, business_name: event.target.value }))}
              />
            </label>
            <label className="field-block">
              Industry
              <input
                value={draft.industry || ''}
                onChange={(event) => setDraft((prev) => ({ ...prev, industry: event.target.value }))}
              />
            </label>
            <label className="field-block">
              Location
              <input
                value={draft.location || ''}
                onChange={(event) => setDraft((prev) => ({ ...prev, location: event.target.value }))}
              />
            </label>
            <label className="field-block">
              Target audience
              <input
                value={draft.target_audience || ''}
                onChange={(event) => setDraft((prev) => ({ ...prev, target_audience: event.target.value }))}
              />
            </label>
            <label className="field-block">
              Core offer
              <input
                value={draft.core_offer || ''}
                onChange={(event) => setDraft((prev) => ({ ...prev, core_offer: event.target.value }))}
              />
            </label>
            <label className="field-block">
              Tone
              <input
                value={draft.tone_guess || ''}
                onChange={(event) => setDraft((prev) => ({ ...prev, tone_guess: event.target.value }))}
              />
            </label>
          </div>
          <button type="button" className="btn btn-secondary" onClick={saveEdits}>
            Save details
          </button>
        </section>
      )}

      <section className="panel chat-panel">
        <div className="chat-log">
          {Object.entries(guidedAnswers).map(([questionId, answer]) => (
            <div key={questionId} className="chat-turn">
              <p className="chat-question">{questionPromptById[questionId] || questionId}</p>
              <p className="chat-answer">{answer}</p>
            </div>
          ))}

          {activeQuestion && (
            <div className="chat-turn current">
              <p className="chat-question">
                Stage {activeQuestion.stage} {activeQuestion.required ? '(required)' : '(optional)'}: {activeQuestion.prompt}
              </p>
              {activeQuestion.input.type === 'select' ? (
                <div className="options-row">
                  {activeQuestion.input.options.map((option) => (
                    <button key={option} type="button" className="option-chip" onClick={() => selectAnswer(option)}>
                      {option}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-answer-row">
                  <input
                    value={textDraft}
                    onChange={(event) => setTextDraft(event.target.value)}
                    placeholder={activeQuestion.input.placeholder}
                  />
                  <button type="button" className="btn btn-primary" onClick={submitTextAnswer}>
                    Continue
                  </button>
                </div>
              )}
              {!activeQuestion.required && (
                <button type="button" className="btn btn-secondary skip-btn" onClick={skipOptionalQuestion}>
                  Skip optional
                </button>
              )}
            </div>
          )}
        </div>

        <label className="field-block">
          Optional: add any extra context or links to improve projection quality.
          <textarea
            rows={4}
            value={extraContext}
            onChange={(event) => setExtraContext(event.target.value)}
            placeholder="Paste notes, additional URL(s), or campaign context..."
          />
        </label>

        {publishPending && (
          <>
            <p className="analysis-error">
              Stage F requires "Publish now" before projections can run. Confirm publish to continue.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => answerQuestion('q_publish_confirm', 'Publish now')}
            >
              Confirm publish now
            </button>
          </>
        )}

        <button type="button" className="btn btn-primary report-btn" disabled={!completion.canGenerateReport} onClick={handleGenerate}>
          Publish profile and generate Stage G insights
        </button>
      </section>
    </main>
  )
}
