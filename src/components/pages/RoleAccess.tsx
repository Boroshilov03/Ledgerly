import { BadgeCheck, Check, LockKeyhole } from 'lucide-react'
import type { Role } from '../../types'
import { PageHeader } from '../ui'

export function RoleAccess({ role, setRole }: { role: Role; setRole: (role: Role) => void }) {
  const roles = [
    { key: 'client' as const, name: 'Maya Chen', description: 'Client · personal return', access: ['Tasks and requests', 'Client-visible messages', 'Return milestones'], hidden: ['Internal notes', 'Firm workload', 'AI review panel'] },
    { key: 'preparer' as const, name: 'Ana Morales', description: 'Tax preparer · Hearth & North', access: ['Assigned returns', 'Source evidence', 'Internal notes and AI review'], hidden: ['Firm-wide admin controls'] },
    { key: 'admin' as const, name: 'Morgan Bell', description: 'Firm administrator', access: ['Firm workload', 'Role setup', 'Team permissions'], hidden: ['Direct tax field editing without assignment'] },
  ]
  const current = roles.find((item) => item.key === role)!

  return (
    <section className="page roles-page">
      <PageHeader
        eyebrow="One product · tailored context"
        title="Same system. Clear permissions."
        description="A person can work for the firm and have their own return without mixing the two contexts."
        action={<span className="role-badge"><BadgeCheck size={16} /> Demo role switcher</span>}
      />
      <div className="role-layout">
        <div className="role-list">
          {roles.map((item) => (
            <button className={role === item.key ? 'selected' : ''} key={item.key} onClick={() => setRole(item.key)}>
              <span className="role-avatar">{item.name.split(' ').map((word) => word[0]).join('')}</span>
              <span>
                <b>{item.name}</b>
                <small>{item.description}</small>
              </span>
              {role === item.key && <Check size={17} />}
            </button>
          ))}
        </div>
        <article className="access-card">
          <p className="eyebrow">Active context</p>
          <h2>{current.name}</h2>
          <p>{current.description}</p>
          <div className="permission-list">
            {current.access.map((item) => (
              <span key={item}><Check size={15} /> {item}</span>
            ))}
          </div>
          <div className="permission-list hidden-list">
            {current.hidden.map((item) => (
              <span key={item}><LockKeyhole size={15} /> Hidden: {item}</span>
            ))}
          </div>
          <div className="context-boundary">
            <LockKeyhole size={17} />
            <span><b>Context boundary</b> {role === 'preparer' ? 'Maya’s personal-return data is visible only through your assigned-work access.' : role === 'client' ? 'Internal notes, firm workloads, and reviewer signals are intentionally hidden.' : 'Administrative controls do not grant authority to modify a tax field.'}</span>
          </div>
        </article>
      </div>
    </section>
  )
}
