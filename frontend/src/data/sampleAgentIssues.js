// Sample queue for the support agent (Priya Nair). Real data will come from the API later.
const HOUR = 60 * 60 * 1000

function hoursFromNow(hours) {
  return new Date(Date.now() + hours * HOUR).toISOString()
}

export const agentIssues = [
  {
    id: 'FG-1052',
    title: 'Reporting tool shows "access denied" for the finance team',
    category: 'Access',
    priority: 'Critical',
    status: 'Assigned',
    reportedBy: 'Neha Verma',
    department: 'Finance',
    createdAt: hoursFromNow(-3.2),
    dueAt: hoursFromNow(0.8),
  },
  {
    id: 'FG-1048',
    title: 'VPN disconnects every few minutes',
    category: 'Network',
    priority: 'High',
    status: 'In Progress',
    reportedBy: 'Aarav Mehta',
    department: 'Sales',
    createdAt: hoursFromNow(-6),
    dueAt: hoursFromNow(6),
  },
  {
    id: 'FG-1050',
    title: 'Printer on the third floor is offline',
    category: 'Hardware',
    priority: 'Medium',
    status: 'Assigned',
    reportedBy: 'Vikram Rao',
    department: 'Operations',
    createdAt: hoursFromNow(-10),
    dueAt: hoursFromNow(38),
  },
  {
    id: 'FG-1046',
    title: 'Design tool says the licence has expired',
    category: 'Software',
    priority: 'Medium',
    status: 'Reopened',
    reportedBy: 'Neha Verma',
    department: 'Marketing',
    createdAt: hoursFromNow(-50),
    dueAt: hoursFromNow(-2),
    reopenReason:
      'The licence key still shows as expired after restarting the app.',
  },
  {
    id: 'FG-1041',
    title: 'Request for a spare laptop charger',
    category: 'Hardware',
    priority: 'Low',
    status: 'Assigned',
    reportedBy: 'Vikram Rao',
    department: 'Operations',
    createdAt: hoursFromNow(-30),
    dueAt: hoursFromNow(90),
  },
  {
    id: 'FG-1039',
    title: 'Laptop battery drains within an hour',
    category: 'Hardware',
    priority: 'Medium',
    status: 'Pending Verification',
    reportedBy: 'Aarav Mehta',
    department: 'Sales',
    createdAt: hoursFromNow(-30),
    dueAt: hoursFromNow(18),
    resolvedAt: hoursFromNow(-2),
    resolutionNote:
      'Replaced the battery pack and recalibrated the power settings.',
  },
  {
    id: 'FG-1015',
    title: 'Email signature template not loading',
    category: 'Software',
    priority: 'Low',
    status: 'Closed',
    reportedBy: 'Aarav Mehta',
    department: 'Sales',
    createdAt: hoursFromNow(-200),
    dueAt: hoursFromNow(-80),
  },
]