import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  ClipboardList,
  Clock,
  Plus,
  ShieldAlert,
} from 'lucide-react'
import IssueTable from '../../components/IssueTable.jsx'
import StatCard from '../../components/StatCard.jsx'
import { employeeIssues } from '../../data/sampleIssues.js'
import '../../styles/dashboard.css'

function EmployeeDashboard() {
  const [now] = useState(() => Date.now())

  // Summary numbers for the stat cards
  const totalIssues = employeeIssues.length
  const activeIssues = employeeIssues.filter(
    (issue) => issue.status !== 'Closed',
  ).length
  const awaitingVerification = employeeIssues.filter(
    (issue) => issue.status === 'Pending Verification',
  ).length
  const breachedIssues = employeeIssues.filter(
    (issue) => issue.status !== 'Closed' && new Date(issue.dueAt) < now,
  ).length

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>Welcome back, Aarav</h1>
          <p className="text-muted">
            Track your requests, deadlines and resolutions in one place.
          </p>
        </div>

        <Link to="/employee/new-issue" className="btn btn--primary">
          <Plus size={18} aria-hidden="true" />
          New issue
        </Link>
      </header>

      <section className="stat-grid" aria-label="Issue summary">
        <StatCard
          label="Total issues"
          value={totalIssues}
          icon={ClipboardList}
          tone="slate"
        />
        <StatCard
          label="Active issues"
          value={activeIssues}
          icon={Clock}
          tone="teal"
        />
        <StatCard
          label="Awaiting your verification"
          value={awaitingVerification}
          icon={BadgeCheck}
          tone="amber"
        />
        <StatCard
          label="SLA breached"
          value={breachedIssues}
          icon={ShieldAlert}
          tone="red"
        />
      </section>

      <IssueTable title="My issues" issues={employeeIssues} />
    </>
  )
}

export default EmployeeDashboard