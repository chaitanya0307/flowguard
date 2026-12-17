import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import PriorityBadge from './PriorityBadge.jsx'
import SlaCountdown from './SlaCountdown.jsx'
import './FormField.css'
import './AssignRow.css'

// One unassigned issue with a dropdown for choosing an agent.
// "agents" arrives sorted by workload, so the first one is the suggestion.
function AssignRow({ issue, agents, onAssign }) {
  const [choice, setChoice] = useState('')

  // Until the manager picks someone, follow the suggested (least busy) agent
  const selected = choice || agents[0].name

  return (
    <li className="assign-row">
      <div className="assign-row__info">
        <div className="assign-row__top">
          <strong>{issue.id}</strong>
          <PriorityBadge level={issue.priority} />
          <span className="text-muted">{issue.category}</span>
          <SlaCountdown
            createdAt={issue.createdAt}
            dueAt={issue.dueAt}
            status={issue.status}
          />
        </div>
        <span>{issue.title}</span>
      </div>

      <div className="assign-row__controls">
        <label className="assign-row__label" htmlFor={`agent-${issue.id}`}>
          Assign {issue.id} to
        </label>
        <select
          id={`agent-${issue.id}`}
          className="form-input assign-row__select"
          value={selected}
          onChange={(event) => setChoice(event.target.value)}
        >
          {agents.map((agent, index) => (
            <option key={agent.id} value={agent.name}>
              {agent.name} ({agent.load} active)
              {index === 0 ? ' - suggested' : ''}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => onAssign(issue.id, selected)}
        >
          <UserPlus size={18} aria-hidden="true" />
          Assign
        </button>
      </div>
    </li>
  )
}

export default AssignRow