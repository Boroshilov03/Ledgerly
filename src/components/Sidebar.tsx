import { Check, ChevronRight, CircleHelp, MoreHorizontal } from 'lucide-react'
import type { NavItem, Role, View } from '../types'

type SidebarProps = {
  role: Role
  view: View
  visibleNav: NavItem[]
  onNavigate: (next: View) => void
  onHelp: () => void
  onCloseMobileNav?: () => void
  mobileNavOpen?: boolean
}

const roleLabelMap: Record<Role, { title: string; subtitle: string; initials: string }> = {
  client: { title: 'Maya · Client', subtitle: 'Client portal', initials: 'MC' },
  preparer: { title: 'Ana · Preparer', subtitle: 'CPA workspace', initials: 'AM' },
  admin: { title: 'Morgan · Admin', subtitle: 'Firm administration', initials: 'MB' },
}

export function Sidebar({ role, view, visibleNav, onNavigate, onHelp, onCloseMobileNav, mobileNavOpen }: SidebarProps) {
  const isClient = role === 'client'
  const user = roleLabelMap[role]

  return (
    <aside className={`sidebar ${mobileNavOpen ? 'mobile-open' : ''}`} aria-hidden={mobileNavOpen ? 'false' : 'true'}>
      <button
        className="brand"
        onClick={() => {
          onNavigate('dashboard')
          onCloseMobileNav?.()
        }}
        aria-label="Go to Ledgerly overview"
      >
        <span className="brand-mark"><span /></span>
        <span>ledgerly</span>
      </button>

      <div className="workspace-switcher">
        <span className="firm-avatar">HN</span>
        <span>
          <b>Hearth & North</b>
          <small>{user.subtitle}</small>
        </span>
        <ChevronRight size={16} />
      </div>

      <nav aria-label="Primary navigation">
        <p className="nav-label">{isClient ? 'Your return' : 'Workspace'}</p>
        {visibleNav.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.label}
              className={`nav-item ${view === item.view ? 'active' : ''}`}
              onClick={() => {
                onNavigate(item.view)
                onCloseMobileNav?.()
              }}
              aria-current={view === item.view ? 'page' : undefined}
            >
              <Icon size={18} />
              <span>{item.label}</span>
              {item.badge && !isClient && <em>{item.badge}</em>}
            </button>
          )
        })}
      </nav>

      {!isClient && (
        <div className="sidebar-bottom">
          <button
            className="nav-item"
            onClick={() => {
              onHelp()
              onCloseMobileNav?.()
            }}
          >
            <CircleHelp size={18} />
            <span>Help center</span>
          </button>
          <button className="user-card" type="button">
            <span className="user-avatar">{user.initials}</span>
            <span>
              <b>{user.title.split(' · ')[0]}</b>
              <small>{user.title.split(' · ')[1] || user.subtitle}</small>
            </span>
            <MoreHorizontal size={18} />
          </button>
        </div>
      )}
    </aside>
  )
}
