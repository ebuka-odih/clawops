/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_ONBOARDING_FLOW, resolveOnboardingFlow } from '../config'
import { buildReport, buildSnapshot } from '../lib/intelligence'
import { extractBusinessInput, fetchOnboardingFlow } from '../lib/extractorClient'

const FlowContext = createContext(null)

export function FlowProvider({ children }) {
  const [intakeInput, setIntakeInput] = useState('')
  const [snapshot, setSnapshot] = useState(null)
  const [guidedAnswers, setGuidedAnswers] = useState({})
  const [report, setReport] = useState(null)

  const [analysisStatus, setAnalysisStatus] = useState('idle')
  const [analysisError, setAnalysisError] = useState('')
  const [analysisSignals, setAnalysisSignals] = useState(null)
  const [analysisMode, setAnalysisMode] = useState('deterministic')
  const [aiRefineEnabled, setAiRefineEnabled] = useState(false)
  const [onboardingFlow, setOnboardingFlow] = useState(DEFAULT_ONBOARDING_FLOW)
  const [flowStatus, setFlowStatus] = useState('idle')
  const [flowError, setFlowError] = useState('')

  useEffect(() => {
    let active = true

    const loadFlow = async () => {
      setFlowStatus('loading')
      setFlowError('')

      try {
        const backendFlow = await fetchOnboardingFlow()
        if (!active) return
        setOnboardingFlow(resolveOnboardingFlow(backendFlow))
        setFlowStatus('ready')
      } catch (error) {
        if (!active) return
        setFlowStatus('fallback')
        setFlowError(error.message || 'Failed to load onboarding flow from backend')
        setOnboardingFlow(DEFAULT_ONBOARDING_FLOW)
      }
    }

    loadFlow()

    return () => {
      active = false
    }
  }, [])

  const submitIntake = useCallback((rawText) => {
    const text = rawText.trim()
    const baseline = buildSnapshot(text)

    setIntakeInput(text)
    setSnapshot(baseline)
    setGuidedAnswers({})
    setReport(null)

    setAnalysisStatus('queued')
    setAnalysisError('')
    setAnalysisSignals(null)
    setAnalysisMode('deterministic')
  }, [])

  const analyzeIntake = useCallback(async () => {
    if (!intakeInput.trim()) return null

    setAnalysisStatus('running')
    setAnalysisError('')

    try {
      const extracted = await extractBusinessInput(intakeInput, { aiRefine: aiRefineEnabled })
      const patch = extracted?.snapshotPatch || {}

      setSnapshot((prev) => {
        const baseline = prev || buildSnapshot(intakeInput)
        return {
          ...baseline,
          ...patch,
          confidence:
            typeof patch.confidence === 'number'
              ? patch.confidence
              : typeof baseline.confidence === 'number'
                ? baseline.confidence
                : 0.72,
        }
      })

      setAnalysisSignals(extracted?.signals || null)
      setAnalysisMode(extracted?.mode || 'deterministic')
      setAnalysisStatus('done')
      return extracted
    } catch (error) {
      setAnalysisError(error.message || 'Failed to extract input data')
      setAnalysisStatus('done')
      return null
    }
  }, [aiRefineEnabled, intakeInput])

  const updateSnapshot = useCallback((patch) => {
    setSnapshot((prev) => ({ ...(prev || {}), ...patch }))
  }, [])

  const answerQuestion = useCallback((questionId, answer) => {
    setGuidedAnswers((prev) => ({ ...prev, [questionId]: answer }))
  }, [])

  const generateReport = useCallback(
    (extraContext = '', snapshotOverride = null) => {
      const baseSnapshot = snapshotOverride || snapshot
      if (!baseSnapshot) return null
      const nextReport = buildReport({ snapshot: baseSnapshot, guidedAnswers, extraContext, onboardingFlow })
      setReport(nextReport)
      return nextReport
    },
    [guidedAnswers, onboardingFlow, snapshot],
  )

  const value = useMemo(
    () => ({
      intakeInput,
      snapshot,
      guidedAnswers,
      report,
      analysisStatus,
      analysisError,
      analysisSignals,
      analysisMode,
      aiRefineEnabled,
      onboardingFlow,
      flowStatus,
      flowError,
      setAiRefineEnabled,
      submitIntake,
      analyzeIntake,
      updateSnapshot,
      answerQuestion,
      generateReport,
    }),
    [
      intakeInput,
      snapshot,
      guidedAnswers,
      report,
      analysisStatus,
      analysisError,
      analysisSignals,
      analysisMode,
      aiRefineEnabled,
      onboardingFlow,
      flowStatus,
      flowError,
      submitIntake,
      analyzeIntake,
      updateSnapshot,
      answerQuestion,
      generateReport,
    ],
  )

  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>
}

export function useFlow() {
  const context = useContext(FlowContext)
  if (!context) {
    throw new Error('useFlow must be used inside FlowProvider')
  }
  return context
}
