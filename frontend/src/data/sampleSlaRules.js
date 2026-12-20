// The rules as they are saved right now (the same values the Priority Engine uses).
// In the final system these live in the database (the app_settings table).
export const defaultRules = {
  weights: { urgency: 3, impact: 4 },
  thresholds: { critical: 28, high: 20, medium: 12 },
  slaHours: { Critical: 4, High: 12, Medium: 48, Low: 120 },
  categoryBonus: {
    Security: 6,
    Payroll: 4,
    Network: 2,
    Access: 2,
    Hardware: 1,
    Software: 1,
    Facilities: 0,
    Other: 0,
  },
}
