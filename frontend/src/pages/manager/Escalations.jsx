import { useState } from 'react'
import { Bell, Check, Clock, TrendingUp } from 'lucide-react'
import EscalationCard from '../../components/EscalationCard.jsx'
import StatCard from '../../components/StatCard.jsx'
import { escalationRecords } from '../../data/sampleEscalations.js'
import { agents } from '../../data/sampleManagerData.js'
import { formatDuration } from '../../utils/time.js'
import '../../styles/dashboard.css'
import './Escalations.css'

function Escalations() {
  const [records, setRecords] = useState(escalationRecords)
  const [now] = useState(() => Date.now())

  // Replaces one record with an updated copy of itself
  function updateRecord(id, changes) {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id ? { ...record, ...changes } : record,
      ),
    )
  }

  function handleAcknowledge(id) {
    updateRecord(id, { acknowledged: true })
  }

  // Handing an issue to someone counts as acknowledging it
  function handleReassign(id, agentName) {
    updateRecord(id, { owner: agentName, acknowledged: true })
  }

  // Waiting records, longest waiting first
  const waiting = records
    .filter((record) => !record.acknowledged)
    .sort((a, b) => new Date(a.escalatedAt) - new Date(b.escalatedAt))
  const handled = records.filter((record) => record.acknowledged)

  const longestWaiting = waiting.length
    ? formatDuration(now - new Date(waiting[0].escalatedAt))
    : '-'

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>Escalations</h1>
          <p className="text-muted">
            Issues that missed their SLA. Acknowledge them, or hand them to
            someone who can fix them.
          </p>
        </div>
      </header>

      <section className="stat-grid" aria-label="Escalation summary">
        <StatCard
          label="Needs acknowledgement"
          value={waiting.length}
          icon={Bell}
          tone="red"
        />
        <StatCard
          label="Acknowledged"
          value={handled.length}
          icon={Check}
          tone="teal"
        />
        <StatCard
          label="Total escalations"
          value={records.length}
          icon={TrendingUp}
          tone="slate"
        />
        <StatCard
          label="Longest waiting"
          value={longestWaiting}
          icon={Clock}
          tone="amber"
        />
      </section>

      <section className="card policy-card">
        <h2>How escalation works</h2>
        <ol className="policy-steps">
          <li>An issue passes its SLA deadline without being resolved.</li>
          <li>FlowGuard escalates it to the manager automatically.</li>
          <li>The manager acknowledges it or reassigns it to another agent.</li>
          <li>Every step is recorded on the issue's accountability timeline.</li>
        </ol>
      </section>

      <section className="escalation-section">
        <h2>Needs acknowledgement</h2>

        {waiting.length > 0 ? (
          waiting.map((record) => (
            <EscalationCard
              key={record.id}
              record={record}
              agents={agents}
              onAcknowledge={handleAcknowledge}
              onReassign={handleReassign}
            />
          ))
        ) : (
          <div className="card">
            <p className="text-muted">
              Every escalation has been handled. Nothing is waiting for you.
            </p>
          </div>
        )}
      </section>

      {handled.length > 0 && (
        <section className="escalation-section">
          <h2>Acknowledged</h2>

          {handled.map((record) => (
            <EscalationCard
              key={record.id}
              record={record}
              agents={agents}
              onAcknowledge={handleAcknowledge}
              onReassign={handleReassign}
            />
          ))}
        </section>
      )}

      <p className="text-muted demo-note">
        Demo mode: changes are not saved yet. In the final system a scheduled
        backend job creates escalations automatically.
      </p>
    </>
  )
}

export default Escalations