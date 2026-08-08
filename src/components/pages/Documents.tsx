import { ChevronRight, FileText, Search, ShieldCheck, Check } from 'lucide-react'
import type { View } from '../../types'
import { PageHeader } from '../ui'

export function Documents({ onOpenReview, onNavigate }: { onOpenReview: () => void; onNavigate: (view: View) => void }) {
  return (
    <section className="page simple-page">
      <PageHeader
        eyebrow="Maya Chen · 2025 return"
        title="Documents"
        description="Every extracted value stays connected to its source."
        action={
          <button className="outline-button" onClick={() => onNavigate('workspace')}>
            <Search size={17} /> Search documents
          </button>
        }
      />

      <div className="document-list">
        <article className="document-card">
          <span className="doc-icon"><FileText size={22} /></span>
          <div>
            <b>2025 Home Office Worksheet</b>
            <small>Uploaded by Maya Chen · Jul 24 · 2 pages</small>
            <span className="linked"><ShieldCheck size={14} /> Linked to Schedule C, line 30</span>
          </div>
          <button className="text-button" onClick={onOpenReview}>
            Review source <ChevronRight size={16} />
          </button>
        </article>
        <article className="document-card">
          <span className="doc-icon soft"><FileText size={22} /></span>
          <div>
            <b>2025 Form 1099-NEC</b>
            <small>Uploaded by Maya Chen · Jul 18 · 1 page</small>
            <span className="linked"><Check size={14} /> 3 values verified</span>
          </div>
          <button className="text-button" onClick={() => onNavigate('workspace')}>
            View in library <ChevronRight size={16} />
          </button>
        </article>
      </div>
    </section>
  )
}
