import { Check, ChevronRight, CircleCheck, FileText, ShieldCheck } from 'lucide-react'
import type { Role, View } from '../../types'

export function ClientPortal({
  onNavigate,
  role,
  clientConfirmed,
  onConfirm,
  returnPercent,
}: {
  onNavigate: (view: View) => void
  role: Role
  clientConfirmed: boolean
  onConfirm: () => void
  returnPercent: number
}) {
  const stepsComplete = clientConfirmed ? 3 : 2

  return (
    <section className="page client-page">
      <div className="client-hero">
        <div>
          <p className="eyebrow">Maya Chen · 2025 tax return</p>
          <h1>{clientConfirmed ? 'You’re on track.' : 'Let’s get your return moving.'}</h1>
          <p>{clientConfirmed ? 'Your tax team has what they need for the next review.' : 'Complete one clear step at a time. Your tax team will take it from there.'}</p>
        </div>
        <div className="client-progress">
          <strong>{stepsComplete} of 3</strong>
          <span>steps complete</span>
          <div><i style={{ width: `${(stepsComplete / 3) * 100}%` }} /></div>
        </div>
      </div>
      <div className="next-action">
        <span className="action-icon"><FileText size={21} /></span>
        <div>
          <p className="eyebrow">Your next step · about 2 minutes</p>
          <h2>{clientConfirmed ? 'Home office details confirmed' : 'Confirm your home office details'}</h2>
          <p>{clientConfirmed ? 'Your preparer can now finish this section of your return.' : 'We found a difference from last year. Review it so your preparer can finish this section.'}</p>
          <button className="primary-action" disabled={clientConfirmed} onClick={() => { onConfirm(); onNavigate('collaboration') }}>
            <Check size={16} /> {clientConfirmed ? 'Confirmation sent' : 'Review details'}
          </button>
        </div>
        <span className="due-card">
          <b>{clientConfirmed ? 'Complete' : 'Due today'}</b>
          <small>{clientConfirmed ? 'Return progress updated' : 'Keeps your return on track'}</small>
        </span>
      </div>
      <div className="client-grid">
        <article>
          <h2>What happens next</h2>
          <ol className="client-steps">
            <li className="complete"><CircleCheck size={17} /><span><b>Tell us about your year</b><small>Completed Jul 18</small></span></li>
            <li className="complete"><CircleCheck size={17} /><span><b>Upload your documents</b><small>Completed Jul 24</small></span></li>
            <li className={clientConfirmed ? 'complete' : 'current'}><CircleCheck size={17} /><span><b>Confirm home office details</b><small>{clientConfirmed ? 'Submitted just now' : 'Your next step'}</small></span></li>
            <li><CircleCheck size={17} /><span><b>We prepare and review</b><small>We’ll update you when it’s ready</small></span></li>
          </ol>
        </article>
        <article>
          <h2>Your return</h2>
          <div className="client-return">
            <span className="status-orb" />
            <div>
              <b>In preparation · {returnPercent}% complete</b>
              <small>Your tax team is reviewing your information.</small>
            </div>
          </div>
          <button className="text-button" onClick={() => onNavigate('status')}>
            See your return status <ChevronRight size={16} />
          </button>
        </article>
      </div>
      {role !== 'client' && (
        <p className="mode-note">
          <ShieldCheck size={15} /> Demo note: switch to the Client context in the header to show how the same product changes its language and access.
        </p>
      )}
    </section>
  )
}
