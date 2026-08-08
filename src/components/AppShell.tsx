import type { ReactNode } from 'react'
import type { NavItem, Role, View } from '../types'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { Toast } from './Toast'

type AppShellProps = {
  role: Role
  view: View
  crumbs: string[]
  visibleNav: NavItem[]
  toastMessage: string
  onCloseToast: () => void
  onNavigate: (view: View) => void
  onHelp: () => void
  roleMenuOpen: boolean
  onToggleRoleMenu: () => void
  onToggleMobileNav: () => void
  mobileNavOpen: boolean
  onSwitchRole: (nextRole: Role) => void
  children: ReactNode
}

export function AppShell({
  role,
  view,
  crumbs,
  visibleNav,
  toastMessage,
  onCloseToast,
  onNavigate,
  onHelp,
  roleMenuOpen,
  onToggleRoleMenu,
  onToggleMobileNav,
  mobileNavOpen,
  onSwitchRole,
  children,
}: AppShellProps) {
  return (
    <div className="app-shell">
      <Sidebar
        role={role}
        view={view}
        visibleNav={visibleNav}
        onNavigate={onNavigate}
        onHelp={onHelp}
        onCloseMobileNav={onToggleMobileNav}
        mobileNavOpen={mobileNavOpen}
      />
      <div className={`sidebar-backdrop ${mobileNavOpen ? 'visible' : ''}`} onClick={onToggleMobileNav} />
      <main className="main-content">
        <Topbar
          role={role}
          crumbs={crumbs}
          onNavigate={onNavigate}
          onHelp={onHelp}
          onToggleRoleMenu={onToggleRoleMenu}
          onToggleMobileNav={onToggleMobileNav}
          roleMenuOpen={roleMenuOpen}
          onSwitchRole={onSwitchRole}
        />

        {toastMessage && <Toast message={toastMessage} onClose={onCloseToast} />}

        {children}
      </main>
    </div>
  )
}
