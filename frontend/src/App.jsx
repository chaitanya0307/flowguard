import { Navigate, Route, Routes } from 'react-router-dom'
import AuthLayout from './layouts/AuthLayout.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import ManageUsers from './pages/admin/ManageUsers.jsx'
import SlaRules from './pages/admin/SlaRules.jsx'
import AgentDashboard from './pages/agent/AgentDashboard.jsx'
import EmployeeDashboard from './pages/employee/EmployeeDashboard.jsx'
import MyIssues from './pages/employee/MyIssues.jsx'
import NewIssue from './pages/employee/NewIssue.jsx'
import Verifications from './pages/employee/Verifications.jsx'
import Analytics from './pages/manager/Analytics.jsx'
import Escalations from './pages/manager/Escalations.jsx'
import ManagerDashboard from './pages/manager/ManagerDashboard.jsx'
import SlaBreaches from './pages/manager/SlaBreaches.jsx'
import PagePlaceholder from './pages/PagePlaceholder.jsx'
import { navigation } from './config/navigation.js'

// Pages that are already built. Key format: "role" for the dashboard home, "role/path" for others.
// Anything not listed here still shows a placeholder.
const pageComponents = {
  employee: EmployeeDashboard,
  'employee/new-issue': NewIssue,
  'employee/issues': MyIssues,
  'employee/verifications': Verifications,
  agent: AgentDashboard,
  manager: ManagerDashboard,
  'manager/breaches': SlaBreaches,
  'manager/escalations': Escalations,
  'manager/analytics': Analytics,
  admin: AdminDashboard,
  'admin/users': ManageUsers,
  'admin/sla-rules': SlaRules,
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {Object.keys(navigation).map((role) => (
        <Route
          key={role}
          path={`/${role}`}
          element={<DashboardLayout role={role} />}
        >
          {navigation[role].map((item) => {
            const pageKey = item.path ? `${role}/${item.path}` : role
            const Page = pageComponents[pageKey]
            const element = Page ? (
              <Page />
            ) : (
              <PagePlaceholder title={item.label} />
            )

            return item.path ? (
              <Route key={pageKey} path={item.path} element={element} />
            ) : (
              <Route key={pageKey} index element={element} />
            )
          })}
        </Route>
      ))}

      <Route path="*" element={<PagePlaceholder title="Page not found" />} />
    </Routes>
  )
}

export default App