export function TopBar({ onHome, onOpenHowItWorks, onOpenSignIn }) {
  return (
    <header className="top-bar">
      <div className="app-shell top-bar-inner">
        <button type="button" className="brand-mark" aria-label="EEC home" onClick={onHome}>
          EEC
        </button>

        <nav className="top-nav" aria-label="Top navigation">
          <button type="button" className="top-link" onClick={onOpenHowItWorks}>
            How it works
          </button>
          <button type="button" className="top-link" onClick={onOpenSignIn}>
            Sign in
          </button>
        </nav>
      </div>
    </header>
  )
}
