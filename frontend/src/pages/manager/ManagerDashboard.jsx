import { useState } from 'react'
import {
  AlertTriangle,
  Inbox,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react'
import AssignRow from '../../components/AssignRow.jsx'
import StatCard from '../../components/StatCard.jsx'
import { agents, managerIssues } from '../../data/sampleManagerData.js'
import { getSlaState } from '../../utils/sla.js'
import '../../styles/dashboard.css'
import './ManagerDashboard.css'

// Statuses that still need work
const OPEN_STATUSES = ['Open', 'Assigned', 'In Progress', 'Reopened']
const PRIORITY_RANK = { Critical: 0, High: 1, Medium: 2, Low: 3 }
// An agent with this many active issues shows a full (amber) workload bar
const FULL_LOAD = 5

function ManagerDashboard() {
  const [issues, setIssues] = useState(managerIssues)
  const [now] = useState(() => Date.now())

  function handleAssign(id, agentName) {
    setIssues((previous) =>
      previous.map((issue) =>
        issue.id === id
          ? { ...issue, assignedTo: agentName, status: 'Assigned' }
          : issue,
      ),
    )
  }

  const openIssues = issues.filter((issue) =>
    OPEN_STATUSES.includes(issue.status),
  )

  // Most urgent first: by priority, then by nearest deadline
  const unassigned = openIssues
    .filter((issue) => issue.assignedTo === 'Unassigned')
    .sort(
      (a, b) =>
        PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] ||
        new Date(a.dueAt) - new Date(b.dueAt),
    )

  // Each agent plus how many open issues they currently own
  const agentsWithLoad = agents.map((agent) => ({
    ...agent,
    load: openIssues.filter((issue) => issue.assignedTo === agent.name).length,
  }))
  const agentsByLoad = [...agentsWithLoad].sort((a, b) => a.load - b.load)

  const attentionCount = openIssues.filter(
    (issue) => getSlaState(issue.createdAt, issue.dueAt, now) !== 'ok',
  ).length
  const escalatedCount = openIssues.filter((issue) => issue.escalated).length

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>Operations overview</h1>
          <p className="text-muted">
            See what needs an owner and who has the capacity to take it.
          </p>
        </div>
      </header>

      <section className="stat-grid" aria-label="Operations summary">
        <StatCard
          label="Open issues"
          value={openIssues.length}
          icon={Inbox}
          tone="slate"
        />
        <StatCard
          label="Unassigned"
          value={unassigned.length}
          icon={UserPlus}
          tone="amber"
        />
        <StatCard
          label="SLA at risk or breached"
          value={attentionCount}
          icon={AlertTriangle}
          tone="red"
        />
        <StatCard
          label="Escalated"
          value={escalatedCount}
          icon={TrendingUp}
          tone="teal"
        />
      </section>

      <div className="manager-grid">
        <section className="card">
          <h2>Needs an owner</h2>
          <p className="text-muted">
            The least busy agent is suggested. Change it if someone else is a
            better fit.
          </p>

          {unassigned.length > 0 ? (
            <ul className="assign-list">
              {unassigned.map((issue) => (
                <AssignRow
                  key={issue.id}
                  issue={issue}
                  agents={agentsByLoad}
                  onAssign={handleAssign}
                />
              ))}
            </ul>
          ) : (
            <p className="assign-empty">
              Every open issue has an owner. Nothing is waiting to be assigned.
            </p>
          )}
        </section>

        <section className="card">
          <h2>
            <Users size={20} aria-hidden="true" /> Team workload
          </h2>

          <ul className="workload-list">
            {agentsWithLoad.map((agent) => (
              <li className="workload-item" key={agent.id}>
                <div className="workload-item__row">
                  <strong>{agent.name}</strong>
                  <span className="text-muted">{agent.load} active</span>
                </div>
                <span className="text-muted">{agent.specialty}</span>
                <div className="workload-bar">
                  <div
                    className={`workload-bar__fill ${
                      agent.load >= FULL_LOAD ? 'workload-bar__fill--full' : ''
                    }`}
                    style={{
                      width: `${Math.min(agent.load / FULL_LOAD, 1) * 100}%`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="text-muted demo-note">
        Demo mode: assignments are not saved yet. The backend will store each
        assignment and record it on the issue's accountability timeline.
      </p>
    </>
  )
}

export default ManagerDashboard