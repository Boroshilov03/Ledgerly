import { Check, ChevronRight, MessageSquare } from 'lucide-react'
import type { Role, View } from '../../types'
import { PageHeader } from '../ui'

function getTimelineSteps(
  clientView: boolean,
  clientConfirmed: boolean,
  resolution: 'open' | 'accepted' | 'corrected',
): Array<[string, string, 'complete' | 'current' | 'future']> {
  return clientView
    ? [
        ['Share information', 'Completed Jul 24', 'complete'],
        ['We prepare your return', clientConfirmed ? 'In progress · your team is reviewing details' : 'Waiting on your home office confirmation', 'current'],
        ['Review and sign', 'We’ll let you know when this is ready', 'future'],
        ['File your return', 'Target: Apr 15, 2026', 'future'],
      ]
    : [
        ['Information gathered', 'Client documents received · Jul 24', 'complete'],
        ['Preparation', clientConfirmed ? 'Ana owns 2 review items · home office confirmed' : 'Ana owns 3 review items · 1 client confirmation outstanding', 'current'],
        ['Quality review', resolution !== 'open' ? 'Ready once remaining items are resolved' : 'Assigned after open items are resolved', 'future'],
        ['Ready to file', 'Awaiting e-signature and payment', 'future'],
      ]
}

function ReturnStageSummary({ clientView, blocking, clientConfirmed, resolution }: { clientView: boolean; blocking: boolean; clientConfirmed: boolean; resolution: 'open' | 'accepted' | 'corrected' }) {
  const heading = clientView
    ? blocking
      ? 'One step from you'
      : 'We are preparing your return'
    : blocking
      ? 'Preparation · waiting on client'
      : resolution !== 'open'
        ? 'Preparation · review in progress'
        : 'Preparation · Ana owns the next action'

  const detail = blocking
    ? 'Confirming your home office details lets Ana finish this section.'
    : clientConfirmed
      ? 'Your confirmation unblocked the home office review.'
      : 'The home office deduction review is complete.'

  return (
    <div className="status-stage">
      <div>
        <p className="eyebrow">Current stage</p>
        <h2>{heading}</h2>
        <p>{detail}</p>
      </div>
      <span className="stage-pill">{blocking ? (clientView ? 'Action needed from you' : 'Client action required') : 'On track'}</span>
    </div>
  )
}

function ReturnTimeline({
  steps,
  blocking,
  clientView,
  onNavigate,
}: {
  steps: Array<[string, string, 'complete' | 'current' | 'future']>
  blocking: boolean
  clientView: boolean
  onNavigate: (view: View) => void
}) {
  return (
    <ol className="return-timeline">
      {steps.map(([title, detail, state]) => (
        <li className={state} key={title}>
          <span>{state === 'complete' ? <Check size={15} /> : state === 'current' ? '2' : '·'}</span>
          <div>
            <b>{title}</b>
            <p>{detail}</p>
          </div>
          {state === 'current' && blocking && (
            <button className="text-button" onClick={() => onNavigate(clientView ? 'client' : 'collaboration')}>
              {clientView ? 'Confirm details' : 'Open task'} <ChevronRight size={15} />
            </button>
          )}
        </li>
      ))}
    </ol>
  )
}

export function ReturnStatus({
  role,
  onNavigate,
  clientConfirmed,
  resolution,
  returnPercent,
}: {
  role: Role
  onNavigate: (view: View) => void
  clientConfirmed: boolean
  resolution: 'open' | 'accepted' | 'corrected'
  returnPercent: number
}) {
  const clientView = role === 'client'
  const blocking = !clientConfirmed && resolution === 'open'
  const steps = getTimelineSteps(clientView, clientConfirmed, resolution)

  return (
    <section className="page status-page">
      <PageHeader
        eyebrow={`Maya Chen · 2025 return · ${returnPercent}% complete`}
        title={clientView ? 'Your return is moving forward.' : 'Return status that means the same thing to everyone.'}
        description={clientView ? 'Your tax team is working through the details you shared.' : 'Client-facing language removes internal noise while preserving ownership for staff.'}
        action={
          <button className="outline-button" onClick={() => onNavigate(clientView ? 'client' : 'collaboration')}>
            <MessageSquare size={17} /> {clientView ? 'Message your team' : 'Open linked conversation'}
          </button>
        }
      />
      <ReturnStageSummary clientView={clientView} blocking={blocking} clientConfirmed={clientConfirmed} resolution={resolution} />
      <ReturnTimeline steps={steps} blocking={blocking} clientView={clientView} onNavigate={onNavigate} />
    </section>
  )
}
