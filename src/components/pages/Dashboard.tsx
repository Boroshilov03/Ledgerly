import { ArrowUpRight, Clock3, ListFilter, ShieldCheck, UserRound } from 'lucide-react'
import type { Task } from '../../types'
import { PageHeader, SummaryCard, TaskTable } from '../ui'

const summaryCards = [
  { label: 'My open work', value: '12', note: '3 due today', variant: 'primary', icon: <ListFilter size={22} /> },
  { label: 'Awaiting clients', value: '8', note: '2 reminders due', icon: <UserRound size={22} /> },
  { label: 'Ready for review', value: '16', note: 'Across 11 returns', icon: <ShieldCheck size={22} /> },
]

export function Dashboard({
  filter,
  setFilter,
  tasks: visibleTasks,
  onOpenReview,
  onOpenTask,
  onActivity,
}: {
  filter: 'All work' | 'Due today' | 'AI review'
  setFilter: (filter: 'All work' | 'Due today' | 'AI review') => void
  tasks: Task[]
  onOpenReview: () => void
  onOpenTask: (task: Task) => void
  onActivity: () => void
}) {
  return (
    <section className="page dashboard-page">
      <PageHeader
        eyebrow="Tuesday, August 6"
        title="Good morning, Ana."
        description={<>You have <b>3 decisions</b> that can move returns forward today.</>}
        action={
          <button className="outline-button" onClick={onActivity}>
            <Clock3 size={17} /> Activity
          </button>
        }
      />

      <div className="focus-strip">
        <div className="focus-number">03</div>
        <div>
          <p className="eyebrow">Today’s focus</p>
          <h2>Resolve the work that is holding up a filing.</h2>
        </div>
        <button className="text-button" onClick={onOpenReview}>
          Start with Maya Chen <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="summary-grid">
        {summaryCards.map((card) => (
          <SummaryCard key={card.label} label={card.label} value={card.value} note={card.note} icon={card.icon} variant={card.variant as 'primary' | undefined} />
        ))}
      </div>

      <div className="section-row">
        <div>
          <h2>Work that needs your decision</h2>
          <p>Ranked by filing impact, due date, and confidence.</p>
        </div>
        <div className="filter-group" aria-label="Filter work">
          {(['All work', 'Due today', 'AI review'] as const).map((option) => (
            <button key={option} className={filter === option ? 'selected' : ''} onClick={() => setFilter(option)}>
              {option}
            </button>
          ))}
        </div>
      </div>

      <TaskTable tasks={visibleTasks} onRowClick={(task) => (task.client === 'Maya Chen' ? onOpenReview() : onOpenTask(task))} />
    </section>
  )
}
