import { Bell, Check, ChevronDown, ChevronRight, Menu, Search } from 'lucide-react'
import type { Role, View } from '../types'

type TopbarProps = {
  role: Role
  crumbs: string[]
  onNavigate: (view: View) => void
  onHelp: () => void
  onToggleRoleMenu: () => void
  onToggleMobileNav: () => void
  roleMenuOpen: boolean
  onSwitchRole: (nextRole: Role) => void
}

const roleOptions: Array<[Role, string, string, string]> = [
  ['preparer', 'Ana Morales', 'Tax preparer', 'AM'],
  ['client', 'Maya Chen', 'Client', 'MC'],
  ['admin', 'Morgan Bell', 'Firm admin', 'MB'],
]

export function Topbar({ role, crumbs, onNavigate, onHelp, onToggleRoleMenu, onToggleMobileNav, roleMenuOpen, onSwitchRole }: TopbarProps) {
  const currentLabel = role === 'client' ? 'Maya · Client' : role === 'admin' ? 'Morgan · Admin' : 'Ana · Preparer'
  const currentInitials = role === 'client' ? 'MC' : role === 'admin' ? 'MB' : 'AM'

  return (
    <header className="topbar">
      <button className="icon-button mobile-menu-button" aria-label="Open navigation" onClick={onToggleMobileNav}>
        <Menu size={19} />
      </button>

      <div className="crumbs">
        {crumbs.map((crumb, index) => (
          <span key={crumb} className="crumb-group">
            {index > 0 && <ChevronRight size={14} />}
            {index === crumbs.length - 1 ? (
              <b>{crumb}</b>
            ) : (
              <button className="crumb-link" onClick={() => index === 0 && onNavigate(role === 'client' ? 'client' : 'dashboard')}>
                {crumb}
              </button>
            )}
          </span>
        ))}
      </div>

      <div className="topbar-actions">
        <button className="icon-button" aria-label="Search workspace" onClick={() => onNavigate('workspace')}>
          <Search size={19} />
        </button>
        <button className="icon-button notification" aria-label="Notifications" onClick={onHelp}>
          <Bell size={19} />
          <i />
        </button>

        <div className="role-control">
          <button className="role-chip" onClick={onToggleRoleMenu} aria-expanded={roleMenuOpen}>
            <span className="avatar-button">{currentInitials}</span>
            <span>{currentLabel}</span>
            <ChevronDown size={14} />
          </button>
          {roleMenuOpen && (
            <div className="role-menu">
              <p>Switch context</p>
              {roleOptions.map(([nextRole, name, detail, initials]) => (
                <button key={nextRole} onClick={() => onSwitchRole(nextRole)}>
                  <span className="menu-avatar">{initials}</span>
                  <span>
                    <b>{name}</b>
                    <small>{detail}</small>
                  </span>
                  {role === nextRole && <Check size={15} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
