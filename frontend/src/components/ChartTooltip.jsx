import './Charts.css'

// Replaces Recharts' default tooltip with one that matches FlowGuard.
// Recharts passes in "active" (is the pointer over a data point?), "label" (the
// x value, such as the day) and "payload" (one entry per series at that point).
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  return (
    <div className="chart-tooltip">
      <span className="chart-tooltip__label">{label}</span>
      {payload.map((entry) => (
        <div className="chart-tooltip__row" key={entry.dataKey}>
          <span
            className="chart-tooltip__key"
            style={{ background: entry.color ?? entry.fill }}
          />
          <strong>{entry.value}</strong>
          <span className="chart-tooltip__name">{entry.name}</span>
        </div>
      ))}
    </div>
  )
}

export default ChartTooltip