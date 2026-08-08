import {
  BadgeCheck, ClipboardCheck, FileSearch, FileText, LayoutDashboard, Layers3,
  ListFilter, MessageSquare, Route, SlidersHorizontal, UsersRound,
} from 'lucide-react'
import type { NavItem, Role, Task, Thread, View } from './types'

export const tasks: Task[] = [
  { client: 'Maya Chen', returnName: '2025 individual return', item: 'Verify home office deduction', value: '$4,860', due: 'Today', urgency: 'high', status: 'AI needs review', targetView: 'review' },
  { client: 'Cedar & Stone LLC', returnName: '2025 business return', item: 'Request missing 1099-NEC', value: '—', due: 'Today', urgency: 'high', status: 'Client action', targetView: 'collaboration' },
  { client: 'Jon Bell', returnName: '2025 individual return', item: 'Review charitable contribution', value: '$1,200', due: 'Tomorrow', urgency: 'medium', status: 'Ready to review', targetView: 'collaboration' },
  { client: 'Grove Dental', returnName: '2025 business return', item: 'Confirm vehicle mileage method', value: '$8,744', due: 'Aug 12', urgency: 'low', status: 'In progress', targetView: 'queue' },
]

export const navItems: NavItem[] = [
  { label: 'Overview', icon: LayoutDashboard, view: 'dashboard' },
  { label: 'Work queue', icon: ListFilter, view: 'queue', badge: '12' },
  { label: 'Returns', icon: FileText, view: 'review' },
  { label: 'Documents', icon: FileSearch, view: 'documents' },
  { label: 'Client portal', icon: Route, view: 'client' },
  { label: 'Collaboration', icon: MessageSquare, view: 'collaboration', badge: '3' },
  { label: 'Return status', icon: ClipboardCheck, view: 'status' },
  { label: 'Workspace library', icon: Layers3, view: 'workspace' },
  { label: 'Role & access', icon: UsersRound, view: 'roles' },
  { label: 'Field states', icon: SlidersHorizontal, view: 'field-states' },
]

export const roleNavViews: Record<Role, View[]> = {
  client: ['client', 'collaboration', 'status', 'documents'],
  preparer: ['dashboard', 'queue', 'review', 'documents', 'collaboration', 'status', 'workspace', 'field-states'],
  admin: ['dashboard', 'queue', 'status', 'workspace', 'roles'],
}

export const defaultViewByRole: Record<Role, View> = { client: 'client', preparer: 'dashboard', admin: 'dashboard' }

export const viewLabels: Record<View, string> = {
  dashboard: 'Overview', queue: 'Work queue', review: 'Maya Chen', documents: 'Documents',
  client: 'Client portal', collaboration: 'Collaboration', status: 'Return status',
  workspace: 'Workspace library', roles: 'Role & access', 'field-states': 'Field states',
}

export const breadcrumbByView: Partial<Record<View, string[]>> = {
  review: ['Overview', 'Maya Chen', 'Home office deduction'],
  collaboration: ['Overview', 'Maya Chen', 'Home office details'],
  documents: ['Overview', 'Maya Chen', 'Documents'],
  status: ['Overview', 'Maya Chen', 'Return status'],
  workspace: ['Overview', 'Workspace library'],
  client: ['Client portal', 'Your return'],
  queue: ['Overview', 'Work queue'],
  roles: ['Firm admin', 'Role & access'],
  'field-states': ['Overview', 'Field states'],
}

export const threads: Record<string, Thread> = {
  'home-office': {
    title: 'Home office details',
    subtitle: 'Maya replied 12 min ago',
    task: 'Confirm business-use percentage',
    owner: 'Ana Morales',
    unread: 1,
    messages: [
      { visibility: 'Client-visible', author: 'Ana Morales', initials: 'AM', text: 'Hi Maya — could you confirm whether the business-use percentage changed from last year?', time: 'Today, 9:14 AM' },
      { visibility: 'Client-visible', author: 'Maya Chen', initials: 'MC', text: 'Yes, I converted the guest room to my office in March. It is used only for the business now.', time: 'Today, 9:31 AM' },
      { visibility: 'Internal', author: 'Ana Morales', initials: 'AM', text: 'Prior-year worksheet was 78%. The new worksheet supports 81%; leave a reviewer note after confirmation.', time: 'Today, 9:36 AM' },
    ],
  },
  'charitable': {
    title: 'Charitable receipt',
    subtitle: 'Waiting on client',
    task: 'Upload missing receipt',
    owner: 'Ana Morales',
    messages: [
      { visibility: 'Client-visible', author: 'Ana Morales', initials: 'AM', text: 'Jon, we need the receipt for your $1,200 donation to confirm the deduction.', time: 'Yesterday, 4:02 PM' },
      { visibility: 'Internal', author: 'Ana Morales', initials: 'AM', text: 'Follow up tomorrow if no upload by noon.', time: 'Yesterday, 4:05 PM' },
    ],
  },
  '1099-nec': {
    title: '1099-NEC request',
    subtitle: 'Due tomorrow',
    task: 'Request missing contractor form',
    owner: 'Ana Morales',
    messages: [
      { visibility: 'Client-visible', author: 'Ana Morales', initials: 'AM', text: 'Cedar & Stone — please upload the 1099-NEC from your contractor before we can finalize expenses.', time: 'Aug 4, 11:20 AM' },
    ],
  },
}
