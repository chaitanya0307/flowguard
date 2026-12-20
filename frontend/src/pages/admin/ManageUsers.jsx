import { useState } from 'react'
import { ShieldCheck, UserCheck, UserX, Users } from 'lucide-react'
import StatCard from '../../components/StatCard.jsx'
import { roles, sampleUsers } from '../../data/sampleUsers.js'
import '../../components/FormField.css'
import '../../styles/dashboard.css'
import './ManageUsers.css'

// "Aarav Mehta" becomes "AM"
function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function ManageUsers() {
  const [users, setUsers] = useState(sampleUsers)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [notice, setNotice] = useState('')

  const activeAdmins = users.filter((user) => user.role === 'Admin' && user.active)

  // Business rule: FlowGuard always needs at least one active admin
  function isLastActiveAdmin(user) {
    return user.role === 'Admin' && user.active && activeAdmins.length === 1
  }

  // Replaces one user with an updated copy of itself
  function updateUser(id, changes) {
    setUsers((previous) =>
      previous.map((user) => (user.id === id ? { ...user, ...changes } : user)),
    )
    setNotice('')
  }

  function handleRoleChange(user, role) {
    if (isLastActiveAdmin(user) && role !== 'Admin') {
      setNotice(
        'FlowGuard needs at least one active admin, so the last admin cannot be given another role.',
      )
      return
    }
    updateUser(user.id, { role })
  }

  function handleToggleActive(user) {
    if (isLastActiveAdmin(user)) {
      setNotice(
        'FlowGuard needs at least one active admin, so the last admin cannot be deactivated.',
      )
      return
    }
    updateUser(user.id, { active: !user.active })
  }

  const search = query.trim().toLowerCase()

  const visible = users
    .filter((user) => {
      const matchesSearch =
        search === '' ||
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search) ||
        user.department.toLowerCase().includes(search)
      const matchesRole = roleFilter === 'All' || user.role === roleFilter
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Active' ? user.active : !user.active)

      return matchesSearch && matchesRole && matchesStatus
    })
    .sort((a, b) => a.name.localeCompare(b.name))

  const activeCount = users.filter((user) => user.active).length

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>Users</h1>
          <p className="text-muted">
            Control who can use FlowGuard and what each person is allowed to do.
          </p>
        </div>
      </header>

      <section className="stat-grid" aria-label="User summary">
        <StatCard
          label="Total users"
          value={users.length}
          icon={Users}
          tone="slate"
        />
        <StatCard
          label="Active"
          value={activeCount}
          icon={UserCheck}
          tone="teal"
        />
        <StatCard
          label="Deactivated"
          value={users.length - activeCount}
          icon={UserX}
          tone="amber"
        />
        <StatCard
          label="Active admins"
          value={activeAdmins.length}
          icon={ShieldCheck}
          tone="slate"
          hint="At least 1 required"
        />
      </section>

      {notice && (
        <p className="users-notice" role="alert">
          {notice}
        </p>
      )}

      <div className="users-toolbar">
        <input
          type="search"
          className="form-input users-search"
          placeholder="Search by name, email or department"
          aria-label="Search users"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          className="form-input users-filter"
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value)}
        >
          <option value="All">All roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
        <select
          className="form-input users-filter"
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All statuses</option>
          <option value="Active">Active</option>
          <option value="Deactivated">Deactivated</option>
        </select>
      </div>

      <p className="text-muted users-count">
        Showing {visible.length} of {users.length} users
      </p>

      <section className="card user-card">
        {visible.length > 0 ? (
          <div className="user-scroll">
            <table className="user-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((user) => (
                  <tr key={user.id} className={user.active ? '' : 'user-row--off'}>
                    <td>
                      <div className="user-table__person">
                        <span className="user-avatar" aria-hidden="true">
                          {initials(user.name)}
                        </span>
                        <div>
                          <div className="user-table__name">{user.name}</div>
                          <div className="user-table__email">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <select
                        className="form-input user-table__select"
                        aria-label={`Role for ${user.name}`}
                        value={user.role}
                        onChange={(event) =>
                          handleRoleChange(user, event.target.value)
                        }
                      >
                        {roles.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{user.department}</td>
                    <td>
                      <span
                        className={`user-status ${
                          user.active ? 'user-status--active' : 'user-status--off'
                        }`}
                      >
                        {user.active ? 'Active' : 'Deactivated'}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn--secondary user-table__action"
                        onClick={() => handleToggleActive(user)}
                      >
                        {user.active ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="users-empty">No users match these filters.</p>
        )}
      </section>

      <p className="text-muted demo-note">
        Demo mode: changes are not saved yet. The backend will store them and
        write each one to the audit log.
      </p>
    </>
  )
}

export default ManageUsers