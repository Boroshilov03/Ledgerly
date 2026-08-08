import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import type { DecisionRecord, Message, Resolution, Role, Task, ThreadId, View } from '../types'
import { breadcrumbByView, defaultViewByRole, navItems, roleNavViews, tasks, viewLabels } from '../mockData'

const normalizeView = (candidate: View, role: Role): View =>
  roleNavViews[role].includes(candidate) ? candidate : defaultViewByRole[role]

const getInitialView = (role: Role): View => {
  const hash = window.location.hash.slice(1) as View
  return hash in viewLabels ? normalizeView(hash, role) : defaultViewByRole[role]
}

export type AppState = {
  view: View
  role: Role
  showAI: boolean
  resolution: Resolution
  filter: 'All work' | 'Due today' | 'AI review'
  toastMessage: string
  roleMenuOpen: boolean
  mobileNavOpen: boolean
  clientConfirmed: boolean
  selectedThread: ThreadId
  selectedDocId: number
  decisionHistory: DecisionRecord[]
  showDecisionHistory: boolean
  highlightEvidence: boolean
  highlightTrail: boolean
  queueTab: 'My work' | 'Team work' | 'Completed'
  extraMessages: Message[]
  displayedTasks: Task[]
  queueTasks: Task[]
  trailRef: RefObject<HTMLDivElement | null>
  paperRef: RefObject<HTMLDivElement | null>
  returnPercent: number
  visibleNav: typeof navItems
  crumbs: string[]
  navigate: (next: View) => void
  onHelp: () => void
  onToggleRoleMenu: () => void
  onToggleMobileNav: () => void
  onCloseMobileNav: () => void
  onSwitchRole: (nextRole: Role) => void
  closeToast: () => void
  openReview: () => void
  openTask: (task: Task) => void
  resolve: (next: Exclude<Resolution, 'open'>) => void
  confirmClientStep: () => void
  scrollToTrail: () => void
  showEvidence: () => void
  setShowAI: (show: boolean) => void
  setFilter: (filter: 'All work' | 'Due today' | 'AI review') => void
  setQueueTab: (tab: 'My work' | 'Team work' | 'Completed') => void
  setSelectedThread: (thread: ThreadId) => void
  setSelectedDocId: (id: number) => void
  setShowDecisionHistory: (show: boolean) => void
  onSend: (text: string) => void
}

export function useAppState(): AppState {
  const [view, setView] = useState<View>(() => getInitialView('preparer'))
  const [showAI, setShowAI] = useState(true)
  const [resolution, setResolution] = useState<Resolution>('open')
  const [filter, setFilter] = useState<'All work' | 'Due today' | 'AI review'>('All work')
  const [toastMessage, setToastMessage] = useState('')
  const [role, setRole] = useState<Role>('preparer')
  const [roleMenuOpen, setRoleMenuOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [clientConfirmed, setClientConfirmed] = useState(false)
  const [selectedThread, setSelectedThread] = useState<ThreadId>('home-office')
  const [selectedDocId, setSelectedDocId] = useState(0)
  const [decisionHistory, setDecisionHistory] = useState<DecisionRecord[]>([])
  const [showDecisionHistory, setShowDecisionHistory] = useState(false)
  const [highlightEvidence, setHighlightEvidence] = useState(false)
  const [highlightTrail, setHighlightTrail] = useState(false)
  const [queueTab, setQueueTab] = useState<'My work' | 'Team work' | 'Completed'>('My work')
  const [extraMessages, setExtraMessages] = useState<Message[]>([])

  const trailRef = useRef<HTMLDivElement>(null)
  const paperRef = useRef<HTMLDivElement>(null)

  const returnPercent = clientConfirmed ? (resolution !== 'open' ? 84 : 78) : 72
  const visibleNav = useMemo(() => navItems.filter((item) => roleNavViews[role].includes(item.view)), [role])
  const crumbs = useMemo(() => breadcrumbByView[view] ?? [viewLabels[view]], [view])
  const displayedTasks = useMemo(() => {
    let list = tasks
    if (filter === 'Due today') list = list.filter((task) => task.due === 'Today')
    if (filter === 'AI review') list = list.filter((task) => task.status === 'AI needs review')
    return list
  }, [filter])

  const queueTasks = useMemo(() => {
    if (queueTab === 'Completed') return []
    if (queueTab === 'Team work') return tasks.filter((task) => task.client !== 'Maya Chen')
    return tasks
  }, [queueTab])

  useEffect(() => {
    window.history.replaceState(null, '', `#${view}`)
  }, [view])

  useEffect(() => {
    const handleHashChange = () => {
      const next = window.location.hash.slice(1) as View
      if (next in viewLabels) {
        setView(normalizeView(next, role))
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [role])

  const notify = useCallback((message: string) => setToastMessage(message), [])
  const closeToast = useCallback(() => setToastMessage(''), [])
  const navigate = useCallback((next: View) => setView(normalizeView(next, role)), [role])
  const onHelp = useCallback(() => notify('Help center opens firm documentation (simulated)'), [notify])
  const onToggleRoleMenu = useCallback(() => setRoleMenuOpen((open) => !open), [])
  const onToggleMobileNav = useCallback(() => setMobileNavOpen((open) => !open), [])
  const onCloseMobileNav = useCallback(() => setMobileNavOpen(false), [])

  const onSwitchRole = useCallback(
    (nextRole: Role) => {
      setRole(nextRole)
      setRoleMenuOpen(false)
      setView(normalizeView(view, nextRole))
      notify(
        nextRole === 'client'
          ? 'Switched to Client context'
          : nextRole === 'admin'
          ? 'Switched to Firm admin context'
          : 'Switched to Tax preparer context',
      )
    },
    [notify, view],
  )

  const openReview = useCallback(() => {
    setView('review')
    notify('Opened Maya Chen’s return review')
  }, [notify])

  const openTask = useCallback(
    (task: Task) => {
      if (task.client === 'Cedar & Stone LLC') setSelectedThread('1099-nec')
      if (task.client === 'Jon Bell') setSelectedThread('charitable')
      setView(task.targetView)
      notify(`Opened ${task.item} for ${task.client}`)
    },
    [notify],
  )

  const resolve = useCallback(
    (next: Exclude<Resolution, 'open'>) => {
      setResolution(next)

      const record: DecisionRecord = {
        action: next === 'accepted' ? 'Accepted AI recommendation' : 'Corrected return field',
        by: 'Ana Morales',
        at: 'Just now',
        detail:
          next === 'accepted'
            ? 'Schedule C line 30 kept at $4,860. Source trail preserved.'
            : 'Schedule C line 30 updated to $4,680. Original worksheet value retained in evidence.',
      }

      setDecisionHistory((history) => [record, ...history])
      notify(next === 'accepted' ? 'AI recommendation accepted and recorded' : 'Amount corrected; the source trail is preserved')
    },
    [notify],
  )

  const confirmClientStep = useCallback(() => {
    setClientConfirmed(true)
    notify('Client confirmation recorded — return progress updated')
  }, [notify])

  const scrollToTrail = useCallback(() => {
    setHighlightTrail(true)
    trailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    window.setTimeout(() => setHighlightTrail(false), 2200)
  }, [])

  const showEvidence = useCallback(() => {
    setHighlightEvidence(true)
    setShowAI(true)
    paperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    window.setTimeout(() => setHighlightEvidence(false), 2200)
  }, [])

  const onSend = useCallback((text: string) => {
    setExtraMessages((messages) => [...messages, { visibility: 'Client-visible', author: 'Ana Morales', initials: 'AM', text, time: 'Just now' }])
  }, [])

  return {
    view,
    role,
    showAI,
    resolution,
    filter,
    toastMessage,
    roleMenuOpen,
    mobileNavOpen,
    clientConfirmed,
    selectedThread,
    selectedDocId,
    decisionHistory,
    showDecisionHistory,
    highlightEvidence,
    highlightTrail,
    queueTab,
    extraMessages,
    displayedTasks,
    queueTasks,
    trailRef,
    paperRef,
    returnPercent,
    visibleNav,
    crumbs,
    navigate,
    onHelp,
    onToggleRoleMenu,
    onToggleMobileNav,
    onCloseMobileNav,
    onSwitchRole,
    closeToast,
    openReview,
    openTask,
    resolve,
    confirmClientStep,
    scrollToTrail,
    showEvidence,
    setShowAI,
    setFilter,
    setQueueTab,
    setSelectedThread,
    setSelectedDocId,
    setShowDecisionHistory,
    onSend,
  }
}
