import { useEffect, useState } from 'react'
import { Modal } from './components/Modal'
import { TopBar } from './components/TopBar'
import { useRouter } from './router'
import { AnalyzingScreen } from './screens/AnalyzingScreen'
import { ConfirmScreen } from './screens/ConfirmScreen'
import { EntryScreen } from './screens/EntryScreen'
import { RefineScreen } from './screens/RefineScreen'
import { ReportScreen } from './screens/ReportScreen'
import './App.css'

const ALLOWED_PATHS = ['/', '/analyze', '/confirm', '/refine', '/report']

function Toast({ message, onDismiss }) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, 2600)
    return () => window.clearTimeout(timer)
  }, [onDismiss])

  return <div className="toast">{message}</div>
}

export default function App() {
  const { location, navigate } = useRouter()
  const [modalType, setModalType] = useState(null)
  const [email, setEmail] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  const closeModal = () => setModalType(null)

  const handleEmailCapture = () => {
    if (!email.includes('@')) return
    setModalType(null)
    setEmail('')
    setToastMessage('Sent. Check your email for the report.')
  }

  useEffect(() => {
    if (!ALLOWED_PATHS.includes(location.pathname)) {
      navigate('/', { replace: true })
    }
  }, [location.pathname, navigate])

  let routeElement = <EntryScreen />
  if (location.pathname === '/analyze') routeElement = <AnalyzingScreen />
  if (location.pathname === '/confirm') routeElement = <ConfirmScreen />
  if (location.pathname === '/refine') routeElement = <RefineScreen />
  if (location.pathname === '/report') {
    routeElement = <ReportScreen onClaim={() => setModalType('signup')} onEmailPdf={() => setModalType('email')} />
  }

  return (
    <>
      <div className="app-bg" aria-hidden="true" />
      <TopBar
        onHome={() => navigate('/')}
        onOpenHowItWorks={() => setModalType('how')}
        onOpenSignIn={() => setModalType('login')}
      />

      {routeElement}

      {modalType === 'how' && (
        <Modal title="How it works" onClose={closeModal}>
          <ol className="modal-list">
            <li>Paste a description or URL.</li>
            <li>AI extracts source signals and creates a draft snapshot.</li>
            <li>Complete onboarding stages A to F to verify and publish profile data.</li>
            <li>Run stage G projections: quick wins, content plan, SEO, competitors, pricing.</li>
            <li>Preview the Business Intelligence Report before signup.</li>
          </ol>
        </Modal>
      )}

      {modalType === 'login' && (
        <Modal title="Sign in" onClose={closeModal}>
          <p className="modal-copy">Use your existing account to access saved reports, daily generation, and export history.</p>
          <button type="button" className="btn btn-primary modal-btn" onClick={closeModal}>
            Continue to sign in
          </button>
        </Modal>
      )}

      {modalType === 'signup' && (
        <Modal title="Claim & Activate" onClose={closeModal}>
          <p className="modal-copy">Claim this report to save, export high-res assets, and activate daily generation workflows.</p>
          <div className="founders-offer">
            <p className="badge">Founding Businesses Program</p>
            <p>First 30 businesses get 30 days free.</p>
          </div>
          <button type="button" className="btn btn-primary modal-btn" onClick={closeModal}>
            Create account
          </button>
        </Modal>
      )}

      {modalType === 'email' && (
        <Modal title="Email me a PDF" onClose={closeModal}>
          <label className="field-block">
            Work email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@company.com"
            />
          </label>
          <button type="button" className="btn btn-primary modal-btn" onClick={handleEmailCapture}>
            Send report
          </button>
        </Modal>
      )}

      {toastMessage && <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />}
    </>
  )
}
