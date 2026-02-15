import { useEffect } from 'react'
import { useFlow } from '../context/FlowContext'
import { useRouter } from '../router'

export function ReportScreen({ onClaim, onEmailPdf }) {
  const { navigate } = useRouter()
  const { snapshot, report, generateReport } = useFlow()

  useEffect(() => {
    if (!snapshot) {
      navigate('/')
      return
    }

    if (!report) {
      generateReport('')
    }
  }, [generateReport, navigate, report, snapshot])

  if (!snapshot || !report) {
    return null
  }

  return (
    <main className="screen app-shell report-screen fade-in-up">
      <section className="report-header panel">
        <p className="badge">Business Intelligence</p>
        <h1>{snapshot.business_name || 'Inferred Name'}</h1>
        <p>Persona • Verification • Stage G Projections</p>
      </section>

      <section className="panel">
        <h2>Verification & Publish</h2>
        <p>
          <strong>Published:</strong> {report.onboarding?.published ? 'Yes' : 'No'}
        </p>
        <p>
          <strong>Required fields complete:</strong> {report.onboarding?.required_answers_complete ? 'Yes' : 'No'}
        </p>
        <p>
          <strong>Requested first projection:</strong> {report.onboarding?.selected_projection_focus || 'Quick Wins'}
        </p>
        {report.onboarding?.missing_required_fields?.length > 0 && (
          <>
            <p>
              <strong>Missing fields:</strong>
            </p>
            <ul className="list-block">
              {report.onboarding.missing_required_fields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="panel">
        <h2>Brand Persona</h2>
        <p>{report.persona_summary}</p>
      </section>

      <section className="panel">
        <h2>Ideal Customer Profile</h2>
        <ul className="list-block">
          {report.icp_bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <div className="chips-wrap">
          {report.pain_points.map((point) => (
            <span key={point} className="pain-chip">
              {point}
            </span>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Positioning Statement</h2>
        <blockquote>{report.positioning_statement}</blockquote>
      </section>

      <section className="panel">
        <h2>Voice & Messaging</h2>
        <p>
          <strong>Tone:</strong> {report.tone}
        </p>
        <p>
          <strong>Style:</strong> {report.style}
        </p>
        <div className="voice-grid">
          <article>
            <h3>Do</h3>
            <ul>
              {report.voice_rules.dos.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Don\'t</h3>
            <ul>
              {report.voice_rules.donts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="panel">
        <h2>Sample Assets (Preview)</h2>
        <div className="assets-grid">
          <article className="asset-card">
            <div className="asset-preview shimmer" />
            <h3>Sample Post</h3>
            <p>{report.sample_assets.post.caption}</p>
            <div className="asset-actions">
              <button type="button" className="btn btn-ghost">
                Regenerate
              </button>
              <button type="button" className="btn btn-ghost">
                Edit tone
              </button>
            </div>
          </article>

          <article className="asset-card">
            <div className="asset-preview shimmer" />
            <h3>Sample Flyer</h3>
            <p>{report.sample_assets.flyer.headline}</p>
            <div className="asset-actions">
              <button type="button" className="btn btn-ghost">
                Regenerate
              </button>
              <button type="button" className="btn btn-ghost">
                Change offer
              </button>
            </div>
          </article>

          <article className="asset-card">
            <div className="asset-preview text-preview">{report.sample_assets.lead_script.text}</div>
            <h3>Lead Reply Script</h3>
            <p>{report.sample_assets.lead_script.text}</p>
            <div className="asset-actions">
              <button type="button" className="btn btn-ghost">
                Shorten
              </button>
              <button type="button" className="btn btn-ghost">
                Make premium
              </button>
            </div>
          </article>
        </div>
      </section>

      <section className="panel">
        <h2>Stage G1: Quick wins (7 days)</h2>
        <ul className="list-block">
          {report.projections.quick_wins.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Stage G2: Content plan</h2>
        <div className="content-plan-list">
          {report.projections.content_plan.map((item) => (
            <article key={`${item.day}-${item.focus}`} className="content-plan-item">
              <p className="snapshot-label">{item.day}</p>
              <p>{item.focus}</p>
              <p className="signals-meta">
                {item.channel} • CTA: {item.cta}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Stage G3: Local SEO</h2>
        <p>{report.projections.seo.snippet}</p>
        <div className="chips-wrap">
          {report.projections.seo.keywords.map((keyword) => (
            <span key={keyword} className="pain-chip">
              {keyword}
            </span>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Stage G4: Competitive positioning summary</h2>
        <p>{report.projections.competitors.summary}</p>
        <ul className="list-block">
          {report.projections.competitors.opportunities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Stage G5: Pricing suggestions</h2>
        <ul className="list-block">
          {report.projections.pricing_suggestions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="panel soft-lock">
        <h2>Your Marketing Engine is ready.</h2>
        <p>Claim this report to save, export, and generate daily assets.</p>
        <div className="snapshot-actions">
          <button type="button" className="btn btn-primary glow" onClick={onClaim}>
            Claim & Activate
          </button>
          <button type="button" className="btn btn-secondary" onClick={onEmailPdf}>
            Email me a PDF
          </button>
        </div>
        <p className="note">PDF export can be gated behind email to increase conversion without full signup.</p>
      </section>
    </main>
  )
}
