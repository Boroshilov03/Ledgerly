import { useState } from 'react'
import { ChevronRight, FileText, Link2, LockKeyhole, MessageSquare, Pencil, Search, Send } from 'lucide-react'
import type { Message, ThreadId, View } from '../../types'
import { threads } from '../../mockData'
import { PageHeader } from '../ui'

export function Collaboration({
  onNavigate,
  selectedThread,
  setSelectedThread,
  extraMessages,
  onSend,
}: {
  onNavigate: (view: View) => void
  selectedThread: ThreadId
  setSelectedThread: (thread: ThreadId) => void
  extraMessages: Message[]
  onSend: (text: string) => void
}) {
  const [audience, setAudience] = useState<'All' | 'Client-visible' | 'Internal'>('All')
  const [reply, setReply] = useState('')
  const thread = threads[selectedThread]
  const messages = [...thread.messages, ...extraMessages]
  const visible = audience === 'All' ? messages : messages.filter((message) => message.visibility === audience)

  return (
    <section className="page collaboration-page">
      <PageHeader
        eyebrow="Maya Chen · 2025 return"
        title={thread.title}
        description="One conversation, anchored to the tax issue—not a separate inbox."
        action={
          <button className="outline-button" onClick={() => onNavigate(selectedThread === 'home-office' ? 'review' : 'queue')}>
            <FileText size={17} /> {selectedThread === 'home-office' ? 'Open return field' : 'Open work queue'}
          </button>
        }
      />
      <div className="context-ribbon">
        <Link2 size={17} />
        <span>
          <b>Connected to:</b> {selectedThread === 'home-office' ? 'Schedule C line 30 · 2025 Home Office Worksheet · task owned by Ana' : selectedThread === 'charitable' ? 'Schedule A · charitable contribution · task owned by Ana' : 'Schedule C · 1099-NEC · task owned by Ana'}
        </span>
        <button onClick={() => onNavigate(selectedThread === 'home-office' ? 'documents' : 'workspace')}>
          Open document <ChevronRight size={15} />
        </button>
      </div>
      <div className="conversation-layout">
        <aside className="thread-list">
          <p className="eyebrow">Open conversations</p>
          {(Object.keys(threads) as ThreadId[]).map((id) => (
            <button key={id} className={`thread ${selectedThread === id ? 'selected' : ''}`} onClick={() => setSelectedThread(id)}>
              <span className={`thread-dot ${id === 'home-office' ? '' : 'muted'}`} />
              <span>
                <b>{threads[id].title}</b>
                <small>{threads[id].subtitle}</small>
              </span>
              {threads[id].unread ? <em>{threads[id].unread}</em> : null}
            </button>
          ))}
        </aside>
        <article className="conversation">
          <div className="conversation-top">
            <div>
              <p className="eyebrow">Task owner · {thread.owner}</p>
              <h2>{thread.task}</h2>
            </div>
            <div className="filter-group">
              {(['All', 'Client-visible', 'Internal'] as const).map((item) => (
                <button key={item} className={audience === item ? 'selected' : ''} onClick={() => setAudience(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="message-list">
            {visible.map((message, index) => (
              <div className={`message ${message.visibility === 'Internal' ? 'internal' : ''}`} key={`${message.time}-${index}`}>
                <span className="message-avatar">{message.initials}</span>
                <div>
                  <div>
                    <b>{message.author}</b>
                    <span className={message.visibility === 'Internal' ? 'internal-label' : 'client-label'}>
                      {message.visibility === 'Internal' ? <><LockKeyhole size={11} /> Internal only</> : 'Visible to client'}
                    </span>
                  </div>
                  <p>{message.text}</p>
                  <small>{message.time}</small>
                </div>
              </div>
            ))}
          </div>
          <div className="reply-box">
            <textarea aria-label="Reply" placeholder="Reply to client…" value={reply} onChange={(event) => setReply(event.target.value)} />
            <div>
              <span>Client-visible reply</span>
              <button className="primary-action" onClick={() => { if (reply.trim()) { onSend(reply.trim()); setReply('') } }}>
                <Send size={15} /> Send
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
