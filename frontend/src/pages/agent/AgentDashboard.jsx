import { useState } from 'react'
import { AlertTriangle, Check, Inbox, Wrench } from 'lucide-react'
import AgentIssueCard from '../../components/AgentIssueCard.jsx'
import StatCard from '../../components/StatCard.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { agentIssues } from '../../data/sampleAgentIssues.js'
import { getSlaState } from '../../utils/sla.js'
import '../../styles/dashboard.css'
import './AgentDashboard.css'

// Statuses that still need work from the agent
const ACTIVE_STATUSES = ['Assigned', 'In Progress', 'Reopened']

function AgentDashboard() {
  const [issues, setIssues] = useState(agentIssues)
  const [now] = useState(() => Date.now())

  // Replaces one issue in the list with an updated copy of itself
  function updateIssue(id, changes) {
    setIssues((previous) =>
      previous.map((issue) =>
        issue.id === id ? { ...issue, ...changes } : issue,
      ),
    )
  }

  function handleStart(id) {
    updateIssue(id, { status: 'In Progress' })
  }

  function handleResolve(id, note) {
    updateIssue(id, {
      status: 'Pending Verification',
      resolvedAt: new Date().toISOString(),
      resolutionNote: note,
    })
  }

  const activeIssues = issues.filter((issue) =>
    ACTIVE_STATUSES.includes(issue.status),
  )
  const queue = [...activeIssues].sort(
    (a, b) => new Date(a.dueAt) - new Date(b.dueAt),
  )
  const resolvedIssues = issues.filter(
    (issue) => !ACTIVE_STATUSES.includes(issue.status),
  )
  const inProgressCount = activeIssues.filter(
    (issue) => issue.status === 'In Progress',
  ).length
  const needsAttentionCount = activeIssues.filter(
    (issue) => getSlaState(issue.createdAt, issue.dueAt, now) !== 'ok',
  ).length

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>Your work queue</h1>
          <p className="text-muted">
            Issues assigned to you, most urgent deadline first.
          </p>
        </div>
      </header>

      <section className="stat-grid" aria-label="Queue summary">
        <StatCard
          label="Active queue"
          value={activeIssues.length}
          icon={Inbox}
          tone="slate"
        />
        <StatCard
          label="In progress"
          value={inProgressCount}
          icon={Wrench}
          tone="teal"
        />
        <StatCard
          label="Needs attention"
          value={needsAttentionCount}
          icon={AlertTriangle}
          tone="red"
        />
        <StatCard
          label="Resolved by me"
          value={resolvedIssues.length}
          icon={Check}
          tone="amber"
        />
      </section>

      <section className="agent-queue">
        <h2>Active issues</h2>

        {queue.length > 0 ? (
          queue.map((issue) => (
            <AgentIssueCard
              key={issue.id}
              issue={issue}
              onStart={handleStart}
              onResolve={handleResolve}
            />
          ))
        ) : (
          <div className="card">
            <p className="text-muted">
              Your queue is clear. New assignments will appear here.
            </p>
          </div>
        )}
      </section>

      <section className="card">
        <h2>Resolved by me</h2>

        <ul className="resolved-list">
          {resolvedIssues.map((issue) => (
            <li className="resolved-list__item" key={issue.id}>
              <div className="resolved-list__row">
                <strong>{issue.id}</strong>
                <span>{issue.title}</span>
                <StatusBadge status={issue.status} />
              </div>
              {issue.resolutionNote && (
                <p className="text-muted">{issue.resolutionNote}</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <p className="text-muted demo-note">
        Demo mode: changes are not saved yet. The backend will store each status
        change on the issue's accountability timeline.
      </p>
    </>
  )
}

export default AgentDashboard