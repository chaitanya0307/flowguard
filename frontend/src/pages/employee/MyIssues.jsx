import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import IssueTable from '../../components/IssueTable.jsx'
import { employeeIssues } from '../../data/sampleIssues.js'
import '../../styles/dashboard.css'

function MyIssues() {
  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>My issues</h1>
          <p className="text-muted">
            Every request you have raised, with its priority, status and
            deadline.
          </p>
        </div>

        <Link to="/employee/new-issue" className="btn btn--primary">
          <Plus size={18} aria-hidden="true" />
          New issue
        </Link>
      </header>

      <IssueTable
        title="All issues"
        issues={employeeIssues}
        showPriorityFilter
        showSort
      />
    </>
  )
}

export default MyIssues
