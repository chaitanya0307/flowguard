import { useState } from 'react'
import './Charts.css'

// A card that wraps a chart. It adds a title, a legend (for 2 or more series)
// and a Chart / Table switch, so every number can also be read as plain text.
//   columns: the table's column names, e.g. ['Day', 'Opened', 'Resolved']
//   rows:    one array of cells per table row
//   children: the chart itself
function ChartCard({ title, description, legend = [], columns, rows, children }) {
  const [view, setView] = useState('chart')

  return (
    <section className="card chart-card">
      <header className="chart-card__header">
        <div>
          <h2>{title}</h2>
          <p className="text-muted">{description}</p>
        </div>

        <div className="view-toggle" role="group" aria-label={`${title} view`}>
          {['chart', 'table'].map((option) => (
            <button
              key={option}
              type="button"
              className={`view-toggle__button ${
                view === option ? 'view-toggle__button--active' : ''
              }`}
              aria-pressed={view === option}
              onClick={() => setView(option)}
            >
              {option === 'chart' ? 'Chart' : 'Table'}
            </button>
          ))}
        </div>
      </header>

      {view === 'chart' && legend.length > 1 && (
        <ul className="chart-legend">
          {legend.map((item) => (
            <li className="chart-legend__item" key={item.name}>
              <span
                className={`chart-legend__key--${item.shape}`}
                style={{ background: item.color }}
              />
              {item.name}
            </li>
          ))}
        </ul>
      )}

      {view === 'chart' ? (
        <div className="chart-card__plot">{children}</div>
      ) : (
        <div className="chart-table-wrap">
          <table className="chart-table">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={index}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default ChartCard