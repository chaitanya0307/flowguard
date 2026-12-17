// Works out the SLA state of an issue at a given moment.
// 'breached' = the deadline has passed
// 'risk'     = less than 25% of the SLA window is left
// 'ok'       = plenty of time left
export function getSlaState(createdAt, dueAt, now) {
  const totalWindow = new Date(dueAt) - new Date(createdAt)
  const remaining = new Date(dueAt) - now

  if (remaining < 0) return 'breached'
  if (remaining < totalWindow * 0.25) return 'risk'
  return 'ok'
}