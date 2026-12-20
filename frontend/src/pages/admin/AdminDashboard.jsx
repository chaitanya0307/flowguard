import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Building2, Inbox, UserCheck, Users } from 'lucide-react'
import ChartCard from '../../components/ChartCard.jsx'
import ChartTooltip from '../../components/ChartTooltip.jsx'
import StatCard from '../../components/StatCard.jsx'
import {
  adminSummary,
  departmentLoad,
  recentActivity,
} from '../../data/sampleAdmin.js'
import { chartTheme } from '../../utils/chartTheme.js'
import { formatDuration } from '../../utils/time.js'
import '../../styles/dashboard.css'
import './AdminDashboard.css'

const tickStyle = { fill: chartTheme.textMuted, fontSize: 12 }

function AdminDashboard() {
  const [now] = useState(() => Date.now())

  const openIssues = departmentLoad.reduce(
    (sum, item) => sum + item.issues,
    0,
  )
  const deactivated = adminSummary.totalUsers - adminSummary.activeUsers

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>Administration</h1>
          <p className="text-muted">
            Accounts, rules and activity across the whole of FlowGuard.
          </p>
        </div>
      </header>

      <section className="stat-grid" aria-label="System summary">
        <StatCard
          label="Total users"
          value={adminSummary.totalUsers}
          icon={Users}
          tone="slate"
        />
        <StatCard
          label="Active users"
          value={adminSummary.activeUsers}
          icon={UserCheck}
          tone="teal"
          hint={`${deactivated} deactivated`}
        />
        <StatCard
          label="Departments"
          value={adminSummary.departments}
          icon={Building2}
          tone="amber"
        />
        <StatCard
          label="Open issues"
          value={openIssues}
          icon={Inbox}
          tone="slate"
        />
      </section>

      <div className="admin-grid">
        <section className="card activity-card">
          <div className="activity-card__header">
            <div>
              <h2>Recent activity</h2>
              <p className="text-muted">
                The latest actions recorded across all issues and settings.
              </p>
            </div>
            <Link className="btn btn--secondary" to="/admin/audit-logs">
              View all
            </Link>
          </div>

          <ul className="activity-list">
            {recentActivity.map((item) => (
              <li className="activity-item" key={item.id}>
                <span
                  className={`activity-item__dot ${
                    item.actor === 'System' ? 'activity-item__dot--system' : ''
                  }`}
                />
                <div>
                  <p>
                    <strong>{item.actor}</strong> {item.action}
                  </p>
                  <span className="activity-item__time">
                    {formatDuration(now - new Date(item.at))} ago
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <ChartCard
          title="Open issues by department"
          description="Issues that still need work"
          columns={['Department', 'Open issues']}
          rows={departmentLoad.map((item) => [item.department, item.issues])}
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={departmentLoad}
              layout="vertical"
              margin={{ top: 4, right: 32, bottom: 4, left: 0 }}
            >
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="department"
                width={90}
                tickLine={false}
                axisLine={{ stroke: chartTheme.axis }}
                tick={tickStyle}
              />
              <Tooltip
                content={<ChartTooltip />}
                cursor={{ fill: chartTheme.hover }}
              />
              <Bar
                dataKey="issues"
                name="Open issues"
                fill={chartTheme.opened}
                barSize={20}
                radius={[0, 4, 4, 0]}
              >
                <LabelList
                  dataKey="issues"
                  position="right"
                  fill={chartTheme.text}
                  fontSize={12}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <p className="text-muted demo-note">
        Demo mode: this is sample data. In the final system every entry comes
        from the audit log stored in the database.
      </p>
    </>
  )
}

export default AdminDashboard