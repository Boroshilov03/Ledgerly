import { AppShell } from './components/AppShell'
import { AppContent } from './AppContent'
import { useAppState } from './hooks/useAppState'

function App() {
  const state = useAppState()

  return (
    <AppShell
      role={state.role}
      view={state.view}
      crumbs={state.crumbs}
      visibleNav={state.visibleNav}
      toastMessage={state.toastMessage}
      onCloseToast={state.closeToast}
      onNavigate={state.navigate}
      onHelp={state.onHelp}
      roleMenuOpen={state.roleMenuOpen}
      onToggleRoleMenu={state.onToggleRoleMenu}
      onToggleMobileNav={state.onToggleMobileNav}
      mobileNavOpen={state.mobileNavOpen}
      onSwitchRole={state.onSwitchRole}
    >
      <AppContent {...state} />
    </AppShell>
  )
}

export { App }
