import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Resolution, Task, TaskStatus } from '../types'

export function ProgressRing({ percent }: { percent: number }) {
  return (
    <div className="progress-ring" aria-label={`Return is ${percent} percent complete`}>
      <svg viewBox="0 0 42 42" aria-hidden="true">
        <circle className="ring-track" cx="21" cy="21" r="15.9155" />
        <circle className="ring-value" cx="21" cy="21" r="15.9155" strokeDasharray={`${percent} ${100 - percent}`} />
      </svg>
      <strong>{percent}%</strong>
    </div>
  )
}

export function StatusPill({ status }: { status: TaskStatus }) {
  const kind = status === 'AI needs review' ? 'ai' : status === 'Client action' || status === 'Missing info' ? 'warn' : status === 'Ready to review' || status === 'Verified' ? 'success' : 'neutral'
  return <span className={`status-pill ${kind}`}>{status}</span>
}

export function FieldStateBadge({ resolution }: { resolution: Resolution }) {
  if (resolution === 'accepted') return <span className="field-state-badge verified"><span className="icon">✓</span> Verified</span>
  if (resolution === 'corrected') return <span className="field-state-badge verified"><span className="icon">✎</span> Corrected · verified</span>
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string
  title: string
  description: string | ReactNode
  action?: ReactNode
}) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="subtle">{description}</p>
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  )
}

export function SummaryCard({
  label,
  value,
  note,
  icon,
  variant,
}: {
  label: string
  value: string
  note: string
  icon: ReactNode
  variant?: 'primary'
}) {
  return (
    <article className={`summary-card ${variant ?? ''}`.trim()}>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        <span>{note}</span>
      </div>
      {icon}
    </article>
  )
}

export function TaskTable({
  tasks,
  onRowClick,
}: {
  tasks: Task[]
  onRowClick: (task: Task) => void
}) {
  return (
    <div className="work-table-wrapper">
      <div className="work-table">
        <div className="table-head">
          <span>Client & return</span>
          <span>Next decision</span>
          <span>Amount</span>
          <span>Due</span>
          <span>Status</span>
          <span />
        </div>
        {tasks.map((task) => (
          <button className="work-row" key={`${task.client}-${task.returnName}`} onClick={() => onRowClick(task)}>
            <span className="client-cell">
              <span className={`client-dot ${task.urgency}`} />
              <span>
                <b>{task.client}</b>
                <small>{task.returnName}</small>
              </span>
            </span>
            <span className="task-name">{task.item}</span>
            <strong className="amount">{task.value}</strong>
            <span className={task.due === 'Today' ? 'due today' : 'due'}>{task.due}</span>
            <StatusPill status={task.status} />
            <ChevronRight className="row-arrow" size={17} />
          </button>
        ))}
      </div>
    </div>
  )
}
