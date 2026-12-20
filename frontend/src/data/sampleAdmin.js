// Sample data for the admin overview. Real figures will come from the API.
const HOUR = 60 * 60 * 1000

function hoursFromNow(hours) {
  return new Date(Date.now() + hours * HOUR).toISOString()
}

export const adminSummary = {
  totalUsers: 24,
  activeUsers: 21,
  departments: 5,
}

// Issues that still need work, by the department that reported them (adds up to 12)
export const departmentLoad = [
  { department: 'IT Support', issues: 5 },
  { department: 'Finance', issues: 3 },
  { department: 'Operations', issues: 2 },
  { department: 'HR', issues: 1 },
  { department: 'Sales', issues: 1 },
]

// Newest first
export const recentActivity = [
  {
    id: 'act-6',
    actor: 'System',
    action: 'escalated FG-1031 after its SLA deadline passed',
    at: hoursFromNow(-0.3),
  },
  {
    id: 'act-5',
    actor: 'Rohan Iyer',
    action: 'assigned FG-1055 to Meera Joshi',
    at: hoursFromNow(-0.8),
  },
  {
    id: 'act-4',
    actor: 'Aarav Mehta',
    action: 'rejected the resolution of FG-1036 and reopened it',
    at: hoursFromNow(-1.5),
  },
  {
    id: 'act-3',
    actor: 'Priya Nair',
    action: 'marked FG-1039 as resolved',
    at: hoursFromNow(-2),
  },
  {
    id: 'act-2',
    actor: 'Sana Kapoor',
    action: 'changed the Critical SLA window from 6 to 4 hours',
    at: hoursFromNow(-26),
  },
  {
    id: 'act-1',
    actor: 'Sana Kapoor',
    action: 'created the account for Meera Joshi (Support Agent)',
    at: hoursFromNow(-50),
  },
]