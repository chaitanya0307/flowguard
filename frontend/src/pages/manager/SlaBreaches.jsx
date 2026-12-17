import { useState } from 'react'
import { AlertTriangle, Clock, ShieldAlert, TrendingUp } from 'lucide-react'
import PriorityBadge from '../../components/PriorityBadge.jsx'
import SlaCountdown from '../../components/SlaCountdown.jsx'
import StatCard from '../../components/StatCard.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { managerIssues } from '../../data/sampleManagerData.js'
import { getSlaState } from '../../utils/sla.js'
import '../../styles/dashboard.css'
import './SlaBreaches.css'

// Statuses that still need work
const OPEN_STATUSES = ['Open', 'Assigned', 'In Progress', 'Reopened']

function SlaBreaches() {
  const [filter, setFilter] = useState('all')
  const [now] = useState(() => Date.now())

  // Open issues that are at risk or past their deadline.
  // Earliest deadline first, so the most overdue issue is at the top.
  const flagged = managerIssues
    .filter((issue) => OPEN_STATUSES.includes(issue.status))
    .map((issue) => ({
      ...issue,
      slaState: getSlaState(issue.createdAt, issue.dueAt, now),
    }))
    .filter((issue) => issue.slaState !== 'ok')
    .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt))

  const breachedCount = flagged.filter(
    (issue) => issue.slaState === 'breached',
  ).length
  const riskCount = flagged.length - breachedCount
  const escalatedCount = flagged.filter((issue) => issue.escalated).length

  const visible =
    filter === 'all'
      ? flagged
      : flagged.filter((issue) => issue.slaState === filter)

  const tabs = [
    { value: 'all', label: `All (${flagged.length})` },
    { value: 'breached', label: `Breached (${breachedCount})` },
    { value: 'risk', label: `At risk (${riskCount})` },
  ]

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>SLA breaches</h1>
          <p className="text-muted">
            Open issues that missed, or are close to missing, their deadline.
            The most overdue come first.
          </p>
        </div>
      </header>

      <section className="stat-grid" aria-label="SLA summary">
        <StatCard
          label="Flagged issues"
          value={flagged.length}
          icon={AlertTriangle}
          tone="slate"
        />
        <StatCard
          label="Breached"
          value={breachedCount}
          icon={ShieldAlert}
          tone="red"
        />
        <StatCard
          label="At risk"
          value={riskCount}
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="Escalated"
          value={escalatedCount}
          icon={TrendingUp}
          tone="teal"
        />
      </section>

      <div className="breach-toolbar">
        <div className="filter-tabs" role="group" aria-label="Filter by SLA state">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`filter-tab ${
                filter === tab.value ? 'filter-tab--active' : ''
              }`}
              aria-pressed={filter === tab.value}
              onClick={() => setFilter(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <p className="text-muted breach-rule">
          Rule: an issue that misses its deadline is escalated automatically.
        </p>
      </div>

      <section className="card breach-card">
        {visible.length > 0 ? (
          <div className="breach-scroll">
            <table className="breach-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assigned to</th>
                  <th>SLA</th>
                  <th>Escalation</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((issue) => (
                  <tr key={issue.id}>
                    <td>
                      <strong>{issue.id}</strong>
                    </td>
                    <td className="breach-table__title">{issue.title}</td>
                    <td>
                      <PriorityBadge level={issue.priority} />
                    </td>
                    <td>
                      <StatusBadge status={issue.status} />
                    </td>
                    <td>
                      {issue.assignedTo === 'Unassigned' ? (
                        <span className="breach-unassigned">Unassigned</span>
                      ) : (
                        issue.assignedTo
                      )}
                    </td>
                    <td>
                      <SlaCountdown
                        createdAt={issue.createdAt}
                        dueAt={issue.dueAt}
                        status={issue.status}
                      />
                    </td>
                    <td>
                      {issue.escalated ? (
                        <span className="badge badge--critical">Escalated</span>
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="breach-empty">No issues match this filter.</p>
        )}
      </section>

      <p className="text-muted demo-note">
        Demo mode: this is sample data. The backend will calculate breaches
        from the real deadlines every minute.
      </p>
    </>
  )
}

export default SlaBreaches