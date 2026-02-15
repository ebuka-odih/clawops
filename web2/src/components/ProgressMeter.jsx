import { PROGRESS_STOPS } from '../config'

export function ProgressMeter({ value, label = 'Building Business Intelligence' }) {
  return (
    <div className="progress-meter" role="status" aria-live="polite">
      <div className="progress-label-row">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${value}%` }} />
      </div>
      <div className="progress-stops" aria-hidden="true">
        {PROGRESS_STOPS.map((stop) => (
          <span key={stop} className={stop <= value ? 'active' : ''}>
            {stop}
          </span>
        ))}
      </div>
    </div>
  )
}
