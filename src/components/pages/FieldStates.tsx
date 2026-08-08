import { useState } from 'react'
import { Check, ChevronRight, CircleHelp, LockKeyhole, Pencil, ShieldCheck, Sparkles } from 'lucide-react'
import type { View } from '../../types'
import { PageHeader } from '../ui'

export function FieldStates({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState('$4,860')
  const [approved, setApproved] = useState(false)
  const [showLegend, setShowLegend] = useState(false)

  return (
    <section className="page field-page">
      <PageHeader
        eyebrow="A consistent interaction language"
        title="Every value tells you what you can do with it."
        description="State is communicated with labels, icons, and context—not color alone. These same badges appear on return review fields."
        action={
          <button className="outline-button" onClick={() => setShowLegend(!showLegend)}>
            <CircleHelp size={17} /> {showLegend ? 'Hide legend' : 'State legend'}
          </button>
        }
      />
      {showLegend && (
        <div className="state-legend">
          <span><Sparkles size={14} /> AI generated — needs human review</span>
          <span><ShieldCheck size={14} /> Verified — source checked</span>
          <span><Pencil size={14} /> Editable — client or staff can change</span>
          <span><LockKeyhole size={14} /> Locked — filed, cannot edit</span>
        </div>
      )}
      <div className="field-state-grid">
        <article className="state-card editable">
          <div className="state-heading">
            <span><Pencil size={16} /> Editable</span>
            <b>Client answer</b>
          </div>
          <p>Change is allowed because the source is the client’s response.</p>
          {editing ? (
            <div className="edit-control">
              <input aria-label="Home office amount" value={value} onChange={(event) => setValue(event.target.value)} />
              <button onClick={() => setEditing(false)}><Check size={15} /></button>
            </div>
          ) : (
            <button className="state-value" onClick={() => setEditing(true)}>{value}<Pencil size={14} /></button>
          )}
          <small>Changes are saved to the return history.</small>
        </article>
        <article className="state-card ai-generated">
          <div className="state-heading">
            <span><Sparkles size={16} /> AI generated</span>
            <b>Extracted value</b>
          </div>
          <p>AI proposed this from a document. It needs a human decision before filing.</p>
          <div className="state-value muted-value">$6,000 <span>78% confidence</span></div>
          <button className="text-button" onClick={() => onNavigate('review')}>
            Review in return workspace <ChevronRight size={15} />
          </button>
        </article>
        <article className="state-card verified">
          <div className="state-heading">
            <span><ShieldCheck size={16} /> Verified</span>
            <b>Reviewed deduction</b>
          </div>
          <p>A firm member checked the source and approved the result.</p>
          <div className="state-value">{value} <span className="verified-label">Ana · today</span></div>
          <button className="text-button" onClick={() => setApproved(!approved)}>
            {approved ? 'Approval retained' : 'Mark approved'} <Check size={15} />
          </button>
        </article>
        <article className="state-card locked">
          <div className="state-heading">
            <span><LockKeyhole size={16} /> Locked</span>
            <b>Filed tax year</b>
          </div>
          <p>This value cannot change because it was included in a filed return.</p>
          <div className="state-value">$12,440 <LockKeyhole size={14} /></div>
          <small>Unlocking requires an amended-return workflow.</small>
        </article>
      </div>
    </section>
  )
}
