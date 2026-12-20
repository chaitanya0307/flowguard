import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Check, Clock, Inbox, ShieldCheck } from 'lucide-react'
import ChartCard from '../../components/ChartCard.jsx'
import ChartTooltip from '../../components/ChartTooltip.jsx'
import StatCard from '../../components/StatCard.jsx'
import {
  analyticsSummary,
  categoryCounts,
  weeklyTrend,
} from '../../data/sampleAnalytics.js'
import { chartTheme } from '../../utils/chartTheme.js'
import '../../styles/dashboard.css'

const tickStyle = { fill: chartTheme.textMuted, fontSize: 12 }

// Prints the value at the LAST point of a line only (a number on every point would be noise).
// "offset" moves the number above (negative) or below (positive) the dot.
function renderEndLabel({ x, y, value, index }, lastIndex, offset) {
  if (index !== lastIndex) return null

  return (
    <text
      x={x}
      y={y + offset}
      textAnchor="middle"
      fill={chartTheme.text}
      fontSize={12}
      fontWeight={600}
    >
      {value}
    </text>
  )
}

function Analytics() {
  const lastIndex = weeklyTrend.length - 1
  const openedTotal = weeklyTrend.reduce((sum, day) => sum + day.opened, 0)
  const resolvedTotal = weeklyTrend.reduce((sum, day) => sum + day.resolved, 0)

  // A dot with a white ring so it stays visible where lines cross
  function dotFor(color) {
    return { r: 4, fill: color, stroke: chartTheme.surface, strokeWidth: 2 }
  }

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>Analytics</h1>
          <p className="text-muted">
            How the support operation performed over the last 7 days.
          </p>
        </div>
      </header>

      <section className="stat-grid" aria-label="Last 7 days at a glance">
        <StatCard
          label="Issues opened"
          value={openedTotal}
          icon={Inbox}
          tone="slate"
        />
        <StatCard
          label="Issues resolved"
          value={resolvedTotal}
          icon={Check}
          tone="teal"
        />
        <StatCard
          label="SLA compliance"
          value={`${analyticsSummary.slaCompliance}%`}
          icon={ShieldCheck}
          tone="amber"
          hint="Target 90%"
        />
        <StatCard
          label="Average resolution time"
          value={analyticsSummary.averageResolution}
          icon={Clock}
          tone="slate"
        />
      </section>

      <div className="analytics-grid">
        <ChartCard
          title="Opened and resolved"
          description="Issues per day over the last 7 days"
          legend={[
            { name: 'Opened', color: chartTheme.opened, shape: 'line' },
            { name: 'Resolved', color: chartTheme.resolved, shape: 'line' },
          ]}
          columns={['Day', 'Opened', 'Resolved']}
          rows={weeklyTrend.map((day) => [day.day, day.opened, day.resolved])}
        >
          <ResponsiveContainer width="100%" height={280}>
            <LineChart
              data={weeklyTrend}
              margin={{ top: 24, right: 16, bottom: 0, left: -12 }}
            >
              <CartesianGrid vertical={false} stroke={chartTheme.grid} />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={{ stroke: chartTheme.axis }}
                tick={tickStyle}
              />
              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tick={tickStyle}
              />
              <Tooltip
                content={<ChartTooltip />}
                cursor={{ stroke: chartTheme.axis }}
              />
              <Line
                dataKey="opened"
                name="Opened"
                stroke={chartTheme.opened}
                strokeWidth={2}
                dot={dotFor(chartTheme.opened)}
                activeDot={{ ...dotFor(chartTheme.opened), r: 5 }}
                label={(props) => renderEndLabel(props, lastIndex, -12)}
              />
              <Line
                dataKey="resolved"
                name="Resolved"
                stroke={chartTheme.resolved}
                strokeWidth={2}
                dot={dotFor(chartTheme.resolved)}
                activeDot={{ ...dotFor(chartTheme.resolved), r: 5 }}
                label={(props) => renderEndLabel(props, lastIndex, 22)}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Issues by category"
          description="Opened in the last 7 days, most first"
          columns={['Category', 'Issues']}
          rows={categoryCounts.map((item) => [item.category, item.issues])}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={categoryCounts}
              layout="vertical"
              margin={{ top: 4, right: 32, bottom: 4, left: 0 }}
            >
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="category"
                width={80}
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
                name="Opened"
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
        Demo mode: these are sample figures. The backend will calculate them
        from the real issue history.
      </p>
    </>
  )
}

export default Analytics