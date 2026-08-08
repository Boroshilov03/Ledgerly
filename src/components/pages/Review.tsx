import type { RefObject } from 'react'
import { Check, ChevronRight, CircleCheck, FileSearch, FileText, LockKeyhole, MessageSquare, MoreHorizontal, PanelRightOpen, ShieldCheck, Sparkles, TriangleAlert, X } from 'lucide-react'
import type { DecisionRecord, Resolution, View } from '../../types'
import { FieldStateBadge, ProgressRing, PageHeader } from '../ui'

function ReviewToolbar({ showAI, setShowAI, onBack }: { showAI: boolean; setShowAI: (show: boolean) => void; onBack: () => void }) {
  return (
    <div className="review-top">
      <button className="back-button" onClick={onBack}>
        <ChevronRight size={17} style={{ transform: 'rotate(180deg)' }} /> All work
      </button>
      <button className={`ai-toggle ${showAI ? 'on' : ''}`} onClick={() => setShowAI(!showAI)}>
        <Sparkles size={16} /> AI review <PanelRightOpen size={16} />
      </button>
    </div>
  )
}

function ReviewSummary({ returnPercent, isResolved }: { returnPercent: number; isResolved: boolean }) {
  return (
    <div className="review-summary">
      <div>
        <div className="review-summary-title">
          <h2>Maya Chen</h2>
          <span className="return-status">In preparation</span>
        </div>
        <p className="subtle">Updated 12 min ago · Filing deadline Apr 15, 2026</p>
      </div>
      <div className="completion review-summary-progress">
        <ProgressRing percent={returnPercent} />
        <div>
          <b>Progress</b>
          <small>{isResolved ? '1 item resolved' : '3 items need attention'}</small>
        </div>
      </div>
    </div>
  )
}

function ReturnPanel({ resolution, displayValue, onScrollToTrail }: { resolution: Resolution; displayValue: string; onScrollToTrail: () => void }) {
  return (
    <article className="return-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Schedule C · Expenses</p>
          <h2>Home office deduction</h2>
        </div>
        <span className={`resolution-badge ${resolution}`}>
          {resolution === 'open' ? 'Needs review' : resolution === 'accepted' ? 'AI accepted' : 'Corrected'}
        </span>
      </div>
      <div className="field-card">
        <div>
          <span>Schedule C, line 30</span>
          <b>Home office deduction</b>
        </div>
        <div className="field-value">
          <strong>{displayValue}</strong>
          <FieldStateBadge resolution={resolution} />
        </div>
        <button className="source-link" onClick={onScrollToTrail}>
          <FileSearch size={16} /> View source trail <ChevronRight size={15} />
        </button>
      </div>
      <div className="calculation">
        <div className="calc-head">
          <b>How this value was calculated</b>
          <span>Visible to firm staff</span>
        </div>
        <div className="calc-line"><span>Home office expenses from worksheet</span><b>$6,000</b></div>
        <div className="calc-line"><span>Business-use percentage</span><b>81%</b></div>
        <div className="calc-total"><span>Allowed deduction</span><strong>{displayValue}</strong></div>
      </div>
      <div className="review-note">
        <ShieldCheck size={18} />
        <span><b>Nothing is hidden.</b> This field retains its source, calculation, and decision history even after it is changed.</span>
      </div>
    </article>
  )
}

function EvidencePanel({ paperRef, trailRef, highlightEvidence, highlightTrail, displayValue }: { paperRef: RefObject<HTMLDivElement | null>; trailRef: RefObject<HTMLDivElement | null>; highlightEvidence: boolean; highlightTrail: boolean; displayValue: string }) {
  return (
    <article className="evidence-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Source evidence</p>
          <h2>2025 Home Office Worksheet</h2>
        </div>
        <button className="icon-button" aria-label="Document actions"><MoreHorizontal size={18} /></button>
      </div>
      <div className="page-chip"><FileText size={14} /> Page 1 of 2 <span>Uploaded Jul 24</span></div>
      <div ref={paperRef} className={`paper ${highlightEvidence ? 'paper-highlight' : ''}`} aria-label="Home Office Worksheet, page one">
        <div className="paper-title">HOME OFFICE WORKSHEET <small>2025 tax year</small></div>
        <div className="paper-rule" />
        <div className="paper-grid">
          <span>Name</span><b>Maya Chen</b>
          <span>Business use of home</span><b className="highlight">81%</b>
          <span>Indirect expenses</span><b>$6,000</b>
          <span>Allowable home office expenses</span><b className="highlight">$4,860</b>
        </div>
        <div className="paper-foot">Amounts provided by taxpayer. Calculation reviewed by preparer.</div>
      </div>
      <div ref={trailRef} className={`trail ${highlightTrail ? 'trail-highlight' : ''}`}>
        <p className="eyebrow">Traceability trail</p>
        <div><span className="trail-dot source" /><p><b>Source value</b><small>Worksheet page 1 · allowable expenses</small></p><strong>$4,860</strong></div>
        <div><span className="trail-dot transform" /><p><b>Transformation</b><small>Matched to Schedule C home office field</small></p><strong>1:1</strong></div>
        <div><span className="trail-dot result" /><p><b>Return field</b><small>Schedule C, line 30</small></p><strong>{displayValue}</strong></div>
      </div>
    </article>
  )
}

function AiReviewPanel({
  showDecisionHistory,
  setShowDecisionHistory,
  decisionHistory,
  showEvidence,
  onResolve,
  onCloseAI,
  resolution,
  sourceValue,
  recommendedValue,
}: {
  showDecisionHistory: boolean
  setShowDecisionHistory: (show: boolean) => void
  decisionHistory: DecisionRecord[]
  showEvidence: () => void
  onResolve: (resolution: Exclude<Resolution, 'open'>) => void
  onCloseAI: () => void
  resolution: Resolution
  sourceValue: string
  recommendedValue: string
}) {
  const isResolved = resolution !== 'open'
  const diffText = recommendedValue === sourceValue ? 'No change' : `-${Number(sourceValue.replace(/[^0-9]/g, '')) - Number(recommendedValue.replace(/[^0-9]/g, ''))} from source`

  if (!isResolved) {
    return (
      <aside className="ai-panel">
        <div className="ai-panel-title">
          <span><Sparkles size={17} /> AI review</span>
          <button aria-label="Close AI review" onClick={onCloseAI}><X size={17} /></button>
        </div>
        <div className="ai-score"><div><p>Confidence</p><b>78%</b></div><span>Review recommended</span></div>
        <div className="ai-support-grid">
          <div className="ai-support-card">
            <h4>Why this field is flagged</h4>
            <p>The worksheet and return field match, but the new business-use ratio differs from prior year and needs validation before filing.</p>
          </div>
          <div className="ai-support-card">
            <h4>What the AI preserved</h4>
            <p>Source, calculation, and decision history remain linked to this field to support review and audit readiness.</p>
          </div>
        </div>
        <div className="ai-metrics">
          <div className="ai-metric"><b>Source chain</b><span>Verified</span></div>
          <div className="ai-metric"><b>Consistency</b><span>Prior-year change detected</span></div>
          <div className="ai-metric"><b>Materiality</b><span>Moderate</span></div>
        </div>
        <div className="ai-diff-panel">
          <div className="diff-row diff-source">
            <span>Source value</span>
            <strong>{sourceValue}</strong>
          </div>
          <div className="diff-row diff-calculated">
            <span>Calculated value</span>
            <strong>{recommendedValue}</strong>
          </div>
          <div className="diff-summary">
            <span>{diffText}</span>
          </div>
        </div>
        <div className="evidence-row">
            <button className="evidence-button" onClick={showEvidence}><FileSearch size={15} /> Open supporting evidence</button>
        </div>
        <div className="risk-callout"><TriangleAlert size={17} /><span><b>Potential change</b> Prior-year business use was 78%. Confirm the new percentage before filing.</span></div>
        <div className="ai-actions">
          <button className="secondary-action" onClick={() => onResolve('corrected')}>Correct amount</button>
          <button className="primary-action" onClick={() => onResolve('accepted')}><Check size={16} /> Accept recommendation</button>
        </div>
        <p className="ai-footer">Your decision is recorded and preserved with the field’s audit trail.</p>
      </aside>
    )
  }

  const resolvedTitle = resolution === 'accepted' ? 'AI recommendation accepted' : 'Return field corrected'
  const resolvedMessage =
    resolution === 'accepted'
      ? 'The AI recommendation is approved and stored with the field history for review later.'
      : 'The field has been corrected while keeping the original evidence and reasoning visible to the team.'

  return (
    <aside className="ai-panel">
      <div className="ai-panel-title">
        <span><Sparkles size={17} /> AI review</span>
        <button aria-label="Close AI review" onClick={() => setShowDecisionHistory(false)}><X size={17} /></button>
      </div>
      <div className="resolved-state">
        <span className="resolved-icon"><Check size={22} /></span>
        <h3>{resolvedTitle}</h3>
        <p>{resolvedMessage}</p>
        <button className="evidence-button" onClick={() => setShowDecisionHistory(!showDecisionHistory)}>
          {showDecisionHistory ? 'Hide decision history' : 'View decision history'} <ChevronRight size={15} />
        </button>
        {showDecisionHistory && (
          <div className="decision-history">
            {decisionHistory.map((record) => (
              <div key={record.at + record.action} className="decision-record">
                <b>{record.action}</b>
                <small>{record.by} · {record.at}</small>
                <p>{record.detail}</p>
              </div>
            ))}
          </div>
        )}
        <p className="ai-storyline">Audit trail preserved. Reopen AI review anytime to revisit support documentation and change rationale.</p>
      </div>
    </aside>
  )
}

export function Review({
  showAI,
  setShowAI,
  resolution,
  onResolve,
  onBack,
  onNavigate,
  returnPercent,
  highlightEvidence,
  highlightTrail,
  trailRef,
  paperRef,
  onScrollToTrail,
  onShowEvidence,
  showDecisionHistory,
  setShowDecisionHistory,
  decisionHistory,
}: {
  showAI: boolean
  setShowAI: (show: boolean) => void
  resolution: Resolution
  onResolve: (resolution: Exclude<Resolution, 'open'>) => void
  onBack: () => void
  onNavigate: (view: View) => void
  returnPercent: number
  highlightEvidence: boolean
  highlightTrail: boolean
  trailRef: RefObject<HTMLDivElement | null>
  paperRef: RefObject<HTMLDivElement | null>
  onScrollToTrail: () => void
  onShowEvidence: () => void
  showDecisionHistory: boolean
  setShowDecisionHistory: (show: boolean) => void
  decisionHistory: DecisionRecord[]
}) {
  const isResolved = resolution !== 'open'
  const displayValue = resolution === 'corrected' ? '$4,680' : '$4,860'
  const sourceValue = '$4,860'
  const recommendedValue = '$4,680'

  return (
    <section className="review-page">
      <PageHeader
        eyebrow="2025 individual return"
        title="Home office deduction"
        description="Review the home office deduction field, preserve traceability, and keep the decision path visible to your team."
        action={
          <button className="outline-button" onClick={() => onNavigate('collaboration')}>
            <MessageSquare size={17} /> Linked question
          </button>
        }
      />
      <ReviewToolbar showAI={showAI} setShowAI={setShowAI} onBack={onBack} />
      <ReviewSummary returnPercent={returnPercent} isResolved={isResolved} />
      <div className={`review-grid ${showAI ? '' : 'ai-hidden'}`}>
        <div className="review-left-stack">
          <ReturnPanel resolution={resolution} displayValue={displayValue} onScrollToTrail={onScrollToTrail} />
          <EvidencePanel paperRef={paperRef} trailRef={trailRef} highlightEvidence={highlightEvidence} highlightTrail={highlightTrail} displayValue={displayValue} />
        </div>
        {showAI && (
          <AiReviewPanel
            showDecisionHistory={showDecisionHistory}
            setShowDecisionHistory={setShowDecisionHistory}
            decisionHistory={decisionHistory}
            showEvidence={onShowEvidence}
            onResolve={onResolve}
            onCloseAI={() => setShowAI(false)}
            resolution={resolution}
            sourceValue={sourceValue}
            recommendedValue={recommendedValue}
          />
        )}
      </div>
    </section>
  )
}
