import { useState } from 'react'
import { Check, Play } from 'lucide-react'
import PriorityBadge from './PriorityBadge.jsx'
import SlaCountdown from './SlaCountdown.jsx'
import StatusBadge from './StatusBadge.jsx'
import { getSlaState } from '../utils/sla.js'
import './FormField.css'
import './AgentIssueCard.css'

const MIN_NOTE_LENGTH = 20

// One issue in the agent's queue.
// "onStart" and "onResolve" are functions passed down by the page.
function AgentIssueCard({ issue, onStart, onResolve }) {
  const [resolving, setResolving] = useState(false)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [now] = useState(() => Date.now())

  const slaState = getSlaState(issue.createdAt, issue.dueAt, now)

  function handleSubmit() {
    if (note.trim().length < MIN_NOTE_LENGTH) {
      setError(
        `Describe what you did (at least ${MIN_NOTE_LENGTH} characters).`,
      )
      return
    }
    onResolve(issue.id, note.trim())
  }

  function handleCancel() {
    setResolving(false)
    setNote('')
    setError('')
  }

  return (
    <article className={`card agent-card agent-card--${slaState}`}>
      <header className="agent-card__header">
        <span className="agent-card__id">{issue.id}</span>
        <PriorityBadge level={issue.priority} />
        <StatusBadge status={issue.status} />
        <span className="agent-card__meta">{issue.category}</span>
        <span className="agent-card__sla">
          <SlaCountdown
            createdAt={issue.createdAt}
            dueAt={issue.dueAt}
            status={issue.status}
          />
        </span>
      </header>

      <h3>{issue.title}</h3>

      <p className="agent-card__meta">
        Reported by {issue.reportedBy}, {issue.department}
      </p>

      {issue.status === 'Reopened' && issue.reopenReason && (
        <div className="reopen-note">
          <span className="reopen-note__label">Reopened by the employee</span>
          <p>{issue.reopenReason}</p>
        </div>
      )}

      {resolving ? (
        <div className="resolve-form">
          <label className="form-field__label" htmlFor={`note-${issue.id}`}>
            Resolution note
          </label>
          <textarea
            id={`note-${issue.id}`}
            className="form-input"
            rows={3}
            placeholder="What was wrong, and what did you do to fix it?"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />

          {error && (
            <p className="form-field__error" role="alert">
              {error}
            </p>
          )}

          <div className="agent-card__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={handleSubmit}
            >
              Submit for verification
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="agent-card__actions">
          {issue.status === 'In Progress' ? (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setResolving(true)}
            >
              <Check size={18} aria-hidden="true" />
              Mark resolved
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onStart(issue.id)}
            >
              <Play size={18} aria-hidden="true" />
              Start work
            </button>
          )}
        </div>
      )}
    </article>
  )
}

export default AgentIssueCard