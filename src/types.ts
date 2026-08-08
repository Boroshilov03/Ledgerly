import type { LucideIcon } from 'lucide-react'

export type View = 'dashboard' | 'review' | 'documents' | 'queue' | 'client' | 'collaboration' | 'status' | 'workspace' | 'roles' | 'field-states'
export type Resolution = 'open' | 'accepted' | 'corrected'
export type Role = 'preparer' | 'client' | 'admin'
export type ThreadId = 'home-office' | 'charitable' | '1099-nec'

export type Urgency = 'high' | 'medium' | 'low'
export type TaskStatus = 'AI needs review' | 'Client action' | 'Ready to review' | 'In progress' | 'Verified' | 'Missing info'
export type DocumentStatus = TaskStatus | 'Needs review'

export type Task = {
  client: string
  returnName: string
  item: string
  value: string
  due: string
  urgency: Urgency
  status: TaskStatus
  targetView: View
}

export type DecisionRecord = { action: string; by: string; at: string; detail: string }
export type Message = { visibility: 'Client-visible' | 'Internal'; author: string; initials: string; text: string; time: string }
export type Thread = { title: string; subtitle: string; task: string; owner: string; unread?: number; messages: Message[] }
export type NavItem = { label: string; icon: LucideIcon; view: View; badge?: string }
export type DocumentItem = { id: number; name: string; client: string; status: DocumentStatus; linkedReview: boolean; linkedConversation: boolean; linkedTask: boolean }
