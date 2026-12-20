// Sample escalation records. Real ones will be created by the backend's scheduled SLA check.
const HOUR = 60 * 60 * 1000

function hoursFromNow(hours) {
  return new Date(Date.now() + hours * HOUR).toISOString()
}

export const escalationRecords = [
  {
    id: 'ESC-003',
    issueId: 'FG-1031',
    title: 'Cannot access shared finance folder',
    priority: 'High',
    escalatedAt: hoursFromNow(-4),
    reason:
      'The SLA deadline passed and the employee reopened the issue after the first fix.',
    owner: 'Karan Shah',
    acknowledged: false,
  },
  {
    id: 'ESC-002',
    issueId: 'FG-1046',
    title: 'Design tool says the licence has expired',
    priority: 'Medium',
    escalatedAt: hoursFromNow(-2),
    reason:
      'The SLA deadline passed and the employee reopened the issue after the first fix.',
    owner: 'Priya Nair',
    acknowledged: false,
  },
  {
    id: 'ESC-001',
    issueId: 'FG-1019',
    title: 'VPN certificate expired for remote staff',
    priority: 'High',
    escalatedAt: hoursFromNow(-30),
    reason: 'The SLA deadline passed with no resolution.',
    owner: 'Karan Shah',
    acknowledged: true,
  },
]