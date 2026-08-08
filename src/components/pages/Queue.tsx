import { ChevronRight, ClipboardCheck } from 'lucide-react'
import type { Task } from '../../types'
import { PageHeader, TaskTable } from '../ui'

export function Queue({
  tasks,
  tab,
  setTab,
  onOpenReview,
  onOpenTask,
}: {
  tasks: Task[]
  tab: 'My work' | 'Team work' | 'Completed'
  setTab: (tab: 'My work' | 'Team work' | 'Completed') => void
  onOpenReview: () => void
  onOpenTask: (task: Task) => void
}) {
  return (
    <section className="page simple-page">
      <PageHeader
        eyebrow="12 assigned to you"
        title="Work queue"
        description="Each item has one clear owner and next action."
      />

      <div className="queue-tabs" role="tablist" aria-label="Queue filter tabs">
        {(['My work', 'Team work', 'Completed'] as const).map((option) => (
          <button
            key={option}
            className={tab === option ? 'selected' : ''}
            onClick={() => setTab(option)}
            role="tab"
            aria-selected={tab === option}
          >
            {option}
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <div className="empty-search">
          <ClipboardCheck size={25} />
          <b>No items in this view</b>
          <span>Completed work appears here once resolved.</span>
        </div>
      ) : (
        <TaskTable tasks={tasks} onRowClick={(task) => (task.client === 'Maya Chen' ? onOpenReview() : onOpenTask(task))} />
      )}
    </section>
  )
}
