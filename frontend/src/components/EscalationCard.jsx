import { useState } from 'react'
import { Check, UserPlus } from 'lucide-react'
import PriorityBadge from './PriorityBadge.jsx'
import { formatDuration } from '../utils/time.js'
import './FormField.css'
import './EscalationCard.css'

// One escalated issue. The manager can acknowledge it or hand it to another agent.
// "onAcknowledge" and "onReassign" are functions passed down by the page.
function EscalationCard({ record, agents, onAcknowledge, onReassign }) {
  const [choice, setChoice] = useState('')
  const [now] = useState(() => Date.now())

  // The issue can be handed to everyone except its current owner
  const options = agents.filter((agent) => agent.name !== record.owner)

  // If the remembered choice is no longer a valid option (for example, that
  // person just became the owner), fall back to the first option.
  const selected = options.some((agent) => agent.name === choice)
    ? choice
    : options[0].name

  const status = record.acknowledged ? 'done' : 'open'
  const escalatedAgo = formatDuration(now - new Date(record.escalatedAt))

  return (
    <article className={`card escalation-card escalation-card--${status}`}>
      <header className="escalation-card__header">
        <span className="escalation-card__id">{record.issueId}</span>
        <PriorityBadge level={record.priority} />
        <span className={`escalation-tag escalation-tag--${status}`}>
          {record.acknowledged ? 'Acknowledged' : 'Needs acknowledgement'}
        </span>
        <span className="escalation-card__meta">
          Escalated {escalatedAgo} ago
        </span>
      </header>

      <h3>{record.title}</h3>

      <div className="escalation-reason">
        <span className="escalation-reason__label">Why it was escalated</span>
        <p>{record.reason}</p>
      </div>

      <p className="escalation-card__meta">
        Current owner: <strong>{record.owner}</strong>
      </p>

      <div className="escalation-card__actions">
        {!record.acknowledged && (
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => onAcknowledge(record.id)}
          >
            <Check size={18} aria-hidden="true" />
            Acknowledge
          </button>
        )}

        <label
          className="escalation-card__label"
          htmlFor={`reassign-${record.id}`}
        >
          Reassign {record.issueId} to
        </label>
        <select
          id={`reassign-${record.id}`}
          className="form-input escalation-card__select"
          value={selected}
          onChange={(event) => setChoice(event.target.value)}
        >
          {options.map((agent) => (
            <option key={agent.id} value={agent.name}>
              {agent.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => onReassign(record.id, selected)}
        >
          <UserPlus size={18} aria-hidden="true" />
          Reassign
        </button>
      </div>
    </article>
  )
}

export default EscalationCard