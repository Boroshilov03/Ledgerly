import type { ReactNode } from 'react'
import { Dashboard, Documents, FieldStates, ClientPortal, Collaboration, Queue, ReturnStatus, RoleAccess, Review, WorkspaceLibrary } from './components/pages'
import type { AppState } from './hooks/useAppState'
import type { View } from './types'

export function AppContent(props: AppState) {
  const dashboardContent =
    props.role === 'client' ? (
      <ClientPortal
        onNavigate={props.navigate}
        role={props.role}
        clientConfirmed={props.clientConfirmed}
        onConfirm={props.confirmClientStep}
        returnPercent={props.returnPercent}
      />
    ) : (
      <Dashboard
        filter={props.filter}
        setFilter={props.setFilter}
        tasks={props.displayedTasks}
        onOpenReview={props.openReview}
        onOpenTask={props.openTask}
        onActivity={() => props.navigate('queue')}
      />
    )

  const viewMap: Record<View, React.ReactNode> = {
    dashboard: dashboardContent,
    client: (
      <ClientPortal
        onNavigate={props.navigate}
        role={props.role}
        clientConfirmed={props.clientConfirmed}
        onConfirm={props.confirmClientStep}
        returnPercent={props.returnPercent}
      />
    ),
    queue: (
      <Queue tasks={props.queueTasks} tab={props.queueTab} setTab={props.setQueueTab} onOpenReview={props.openReview} onOpenTask={props.openTask} />
    ),
    documents: <Documents onOpenReview={props.openReview} onNavigate={props.navigate} />,
    review: (
      <Review
        showAI={props.showAI}
        setShowAI={props.setShowAI}
        resolution={props.resolution}
        onResolve={props.resolve}
        onBack={() => props.navigate('dashboard')}
        onNavigate={props.navigate}
        returnPercent={props.returnPercent}
        highlightEvidence={props.highlightEvidence}
        highlightTrail={props.highlightTrail}
        trailRef={props.trailRef}
        paperRef={props.paperRef}
        onScrollToTrail={props.scrollToTrail}
        onShowEvidence={props.showEvidence}
        showDecisionHistory={props.showDecisionHistory}
        setShowDecisionHistory={props.setShowDecisionHistory}
        decisionHistory={props.decisionHistory}
      />
    ),
    collaboration: (
      <Collaboration
        onNavigate={props.navigate}
        selectedThread={props.selectedThread}
        setSelectedThread={props.setSelectedThread}
        extraMessages={props.extraMessages}
        onSend={props.onSend}
      />
    ),
    status: <ReturnStatus role={props.role} onNavigate={props.navigate} clientConfirmed={props.clientConfirmed} resolution={props.resolution} returnPercent={props.returnPercent} />,
    workspace: <WorkspaceLibrary onNavigate={props.navigate} selectedDocId={props.selectedDocId} setSelectedDocId={props.setSelectedDocId} />,
    roles: <RoleAccess role={props.role} setRole={props.onSwitchRole} />,
    'field-states': <FieldStates onNavigate={props.navigate} />,
  }

  return <>{viewMap[props.view]}</>
}
