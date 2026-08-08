import { useMemo, useState } from 'react'
import { Check, ChevronRight, ClipboardCheck, FileText, Filter, MessageSquare, Network, Search } from 'lucide-react'
import type { DocumentItem, View } from '../../types'
import { PageHeader, StatusPill } from '../ui'

export function WorkspaceLibrary({
  onNavigate,
  selectedDocId,
  setSelectedDocId,
}: {
  onNavigate: (view: View) => void
  selectedDocId: number
  setSelectedDocId: (id: number) => void
}) {
  const [query, setQuery] = useState('')
  const [onlyOpen, setOnlyOpen] = useState(false)
  const documents = useMemo<DocumentItem[]>(
    () =>
      Array.from({ length: 180 }, (_, index) => ({
        id: index,
        name:
          index === 0
            ? '2025 Home Office Worksheet'
            : index === 1
            ? '2025 Form 1099-NEC'
            : `${index % 3 === 0 ? 'Bank statement' : index % 3 === 1 ? 'Charitable receipt' : 'Mileage log'} · ${String(index + 1).padStart(3, '0')}`,
        client: index % 2 ? 'Maya Chen' : 'Cedar & Stone LLC',
        status: index % 5 === 0 ? 'Needs review' : index % 4 === 0 ? 'Missing info' : 'Verified',
        linkedReview: index === 0,
        linkedConversation: index === 0,
        linkedTask: index === 0,
      })),
    [],
  )
  const matches = documents.filter(
    (document) => (!onlyOpen || document.status !== 'Verified') && `${document.name} ${document.client}`.toLowerCase().includes(query.toLowerCase()),
  )
  const selected = documents.find((document) => document.id === selectedDocId) ?? documents[0]

  return (
    <section className="page workspace-page">
      <PageHeader
        eyebrow="180 documents · one connected workspace"
        title="Find the detail without losing the big picture."
        description="Search, filter, and preserve the path back to the client, return, task, or conversation."
      />
      <div className="library-toolbar">
        <div className="search-input">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search documents, clients, fields…" aria-label="Search documents" />
        </div>
        <button className={onlyOpen ? 'filter-on' : ''} onClick={() => setOnlyOpen(!onlyOpen)}>
          <Filter size={16} /> Needs attention
        </button>
        <span>{matches.length} results</span>
      </div>
      <div className="library-layout">
        <div className="library-list">
          {matches.slice(0, 14).map((document) => (
            <button key={document.id} className={`library-row ${selectedDocId === document.id ? 'selected' : ''}`} onClick={() => setSelectedDocId(document.id)}>
              <span className="doc-icon soft"><FileText size={18} /></span>
              <span>
                <b>{document.name}</b>
                <small>{document.client} · {document.id % 2 ? 'Jul 24' : 'Jul 19'}</small>
              </span>
              <StatusPill status={document.status === 'Needs review' ? 'AI needs review' : document.status} />
              <ChevronRight size={15} />
            </button>
          ))}
          {matches.length === 0 && (
            <div className="empty-search">
              <Search size={25} />
              <b>No documents match “{query}”</b>
              <span>Try a client name, document type, or remove the active filter.</span>
            </div>
          )}
        </div>
        <aside className="library-detail">
          <p className="eyebrow">Selected document</p>
          <h2>{selected.name}</h2>
          <p>{selected.client} · {selected.status}</p>
          {selected.linkedReview && (
            <button onClick={() => onNavigate('review')}>
              <FileText size={15} /> Return field · Schedule C line 30
            </button>
          )}
          {selected.linkedConversation && (
            <button onClick={() => onNavigate('collaboration')}>
              <MessageSquare size={15} /> Conversation · Home office details
            </button>
          )}
          {selected.linkedTask && (
            <button onClick={() => onNavigate('queue')}>
              <ClipboardCheck size={15} /> Task · Verify home office deduction
            </button>
          )}
          {!selected.linkedReview && (
            <button onClick={() => onNavigate('collaboration')}>
              <MessageSquare size={15} /> Related conversation
            </button>
          )}
          <div className="detail-note">
            <Network size={17} />
            <span><b>Deep-link ready</b> URL hash <code>#{window.location.hash.slice(1) || 'workspace'}</code> preserves this workspace context.</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
