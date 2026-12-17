import { useState } from 'react'
import { Search } from 'lucide-react'
import PriorityBadge from './PriorityBadge.jsx'
import SlaCountdown from './SlaCountdown.jsx'
import StatusBadge from './StatusBadge.jsx'
import { issueStatuses } from '../data/sampleIssues.js'
import { formatDate } from '../utils/time.js'
import '../styles/tables.css'

const priorityLevels = ['Critical', 'High', 'Medium', 'Low']

// A searchable, filterable table of issues. Used on several pages.
function IssueTable({
  title,
  issues,
  showPriorityFilter = false,
  showSort = false,
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')

  const query = searchTerm.trim().toLowerCase()

  const matchingIssues = issues.filter((issue) => {
    const matchesSearch =
      !query ||
      issue.title.toLowerCase().includes(query) ||
      issue.id.toLowerCase().includes(query) ||
      issue.category.toLowerCase().includes(query)
    const matchesStatus =
      statusFilter === 'All' || issue.status === statusFilter
    const matchesPriority =
      priorityFilter === 'All' || issue.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  // Copy the array before sorting, because sort() changes the array it is called on.
  const visibleIssues = [...matchingIssues].sort((first, second) => {
    if (sortOrder === 'deadline') {
      // Closed issues go last, then the earliest deadline comes first
      const closedDifference =
        (first.status === 'Closed') - (second.status === 'Closed')
      if (closedDifference !== 0) {
        return closedDifference
      }
      return new Date(first.dueAt) - new Date(second.dueAt)
    }

    return new Date(second.createdAt) - new Date(first.createdAt)
  })

  return (
    <section className="card table-card">
      <div className="table-toolbar">
        <h2>{title}</h2>

        <div className="table-toolbar__filters">
          <label className="search-box">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search by title, ID or category"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <select
            className="filter-select"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All statuses</option>
            {issueStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          {showPriorityFilter && (
            <select
              className="filter-select"
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
              aria-label="Filter by priority"
            >
              <option value="All">All priorities</option>
              {priorityLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          )}

          {showSort && (
            <select
              className="filter-select"
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              aria-label="Sort issues"
            >
              <option value="newest">Newest first</option>
              <option value="deadline">Most urgent first</option>
            </select>
          )}
        </div>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              <th>SLA</th>
              <th>Assigned to</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {visibleIssues.length > 0 ? (
              visibleIssues.map((issue) => (
                <tr key={issue.id}>
                  <td className="data-table__id">{issue.id}</td>
                  <td className="data-table__title">{issue.title}</td>
                  <td>{issue.category}</td>
                  <td>
                    <PriorityBadge level={issue.priority} />
                  </td>
                  <td>
                    <StatusBadge status={issue.status} />
                  </td>
                  <td>
                    <SlaCountdown
                      createdAt={issue.createdAt}
                      dueAt={issue.dueAt}
                      status={issue.status}
                    />
                  </td>
                  <td>{issue.assignedTo}</td>
                  <td>{formatDate(issue.createdAt)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="data-table__empty">
                  No issues match your search or filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="table-footer">
        Showing {visibleIssues.length} of {issues.length} issues
      </p>
    </section>
  )
}

export default IssueTable