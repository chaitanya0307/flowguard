import { useState } from 'react'
import { BadgeCheck, Check, RotateCcw, Star } from 'lucide-react'
import StatCard from '../../components/StatCard.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import VerificationCard from '../../components/VerificationCard.jsx'
import { employeeIssues } from '../../data/sampleIssues.js'
import '../../styles/dashboard.css'
import './Verifications.css'

function Verifications() {
  const [pending, setPending] = useState(() =>
    employeeIssues.filter((issue) => issue.status === 'Pending Verification'),
  )
  const [decisions, setDecisions] = useState([])

  // Called by a card when the employee confirms a decision
  function handleDecide(issue, decision) {
    setPending((previous) => previous.filter((item) => item.id !== issue.id))
    setDecisions((previous) => [{ issue, ...decision }, ...previous])
  }

  const approvals = decisions.filter((decision) => decision.approved)
  const reopenedCount = decisions.length - approvals.length
  const averageRating = approvals.length
    ? (
        approvals.reduce((sum, decision) => sum + decision.rating, 0) /
        approvals.length
      ).toFixed(1)
    : '-'

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>Verifications</h1>
          <p className="text-muted">
            Check each resolution. Approve it to close the issue, or reject it
            to send it back to the support team.
          </p>
        </div>
      </header>

      <section className="stat-grid" aria-label="Verification summary">
        <StatCard
          label="Waiting for you"
          value={pending.length}
          icon={BadgeCheck}
          tone="amber"
        />
        <StatCard
          label="Approved"
          value={approvals.length}
          icon={Check}
          tone="teal"
        />
        <StatCard
          label="Reopened"
          value={reopenedCount}
          icon={RotateCcw}
          tone="red"
        />
        <StatCard
          label="Average rating"
          value={averageRating}
          icon={Star}
          tone="slate"
        />
      </section>

      <section className="verification-section">
        <h2>Waiting for your decision</h2>

        {pending.length > 0 ? (
          pending.map((issue) => (
            <VerificationCard
              key={issue.id}
              issue={issue}
              onDecide={handleDecide}
            />
          ))
        ) : (
          <div className="card">
            <p className="text-muted">
              Nothing is waiting for your verification. Resolved issues will
              appear here.
            </p>
          </div>
        )}
      </section>

      {decisions.length > 0 && (
        <section className="card">
          <h2>Your decisions this session</h2>

          <ul className="decision-log">
            {decisions.map((decision) => (
              <li className="decision-log__item" key={decision.issue.id}>
                <div className="decision-log__row">
                  <strong>{decision.issue.id}</strong>
                  <span>{decision.issue.title}</span>
                  <StatusBadge
                    status={decision.approved ? 'Closed' : 'Reopened'}
                  />
                  {decision.approved && (
                    <span className="text-muted">
                      Rated {decision.rating} out of 5
                    </span>
                  )}
                </div>
                {decision.comment && (
                  <p className="text-muted">{decision.comment}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-muted demo-note">
        Demo mode: decisions are not saved yet. The backend will store them and
        record them on each issue's accountability timeline.
      </p>
    </>
  )
}

export default Verifications