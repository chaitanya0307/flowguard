// Sample numbers for the analytics page. Real figures will be calculated by the backend.
const DAY = 24 * 60 * 60 * 1000

// A short label such as "Sun 20" for a day N days ago
function dayLabel(daysAgo) {
  return new Date(Date.now() - daysAgo * DAY).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
  })
}

const openedPerDay = [9, 12, 8, 14, 11, 6, 7]
const resolvedPerDay = [7, 10, 9, 11, 12, 8, 6]

// Oldest day first, today last
export const weeklyTrend = openedPerDay.map((count, index) => ({
  day: dayLabel(6 - index),
  opened: count,
  resolved: resolvedPerDay[index],
}))

// Issues opened in the same 7 days, split by category (adds up to 67)
export const categoryCounts = [
  { category: 'Network', issues: 19 },
  { category: 'Software', issues: 14 },
  { category: 'Access', issues: 11 },
  { category: 'Hardware', issues: 9 },
  { category: 'Payroll', issues: 7 },
  { category: 'Security', issues: 4 },
  { category: 'Facilities', issues: 3 },
]

export const analyticsSummary = {
  slaCompliance: 87,
  averageResolution: '5h 40m',
}