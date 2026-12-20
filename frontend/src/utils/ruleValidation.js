// Pure helper functions for the SLA rules page: no React in here, just data in and results out.

// Urgency and impact are each rated from 1 to 4
export const SCALE_MAX = 4

// Allowed range [min, max] for every field in each group
const LIMITS = {
  weights: [1, 10],
  thresholds: [1, 100],
  slaHours: [1, 720],
  categoryBonus: [0, 10],
}

const PRIORITY_ORDER = ['Critical', 'High', 'Medium', 'Low']

// "12" becomes 12. Anything that is not a whole number (empty, "abc", "1.5", "-3") becomes null.
function parseWholeNumber(text) {
  if (!/^\d+$/.test(text.trim())) {
    return null
  }
  return Number(text)
}

// Text boxes hold text, so the editable copy of the rules stores every number as a string.
export function toDraft(rules) {
  const draft = {}
  for (const group of Object.keys(rules)) {
    draft[group] = {}
    for (const key of Object.keys(rules[group])) {
      draft[group][key] = String(rules[group][key])
    }
  }
  return draft
}

// The reverse of toDraft. A field that is not a valid number becomes NaN.
export function toRules(draft) {
  const rules = {}
  for (const group of Object.keys(draft)) {
    rules[group] = {}
    for (const key of Object.keys(draft[group])) {
      rules[group][key] = parseWholeNumber(draft[group][key]) ?? NaN
    }
  }
  return rules
}

// The highest score any issue could reach with these rules
export function calculateMaxScore(rules) {
  return (
    SCALE_MAX * rules.weights.urgency +
    SCALE_MAX * rules.weights.impact +
    Math.max(...Object.values(rules.categoryBonus))
  )
}

// Checks a draft. Returns { valid, errors, rules }:
//   errors: { 'group.key': 'message' } for each field with a problem
//   rules:  the numbers (only fully meaningful when valid is true)
export function validateRules(draft) {
  const errors = {}
  const rules = {}

  // 1. Every field must be a whole number inside its allowed range
  for (const group of Object.keys(draft)) {
    rules[group] = {}
    const [min, max] = LIMITS[group]

    for (const key of Object.keys(draft[group])) {
      const value = parseWholeNumber(draft[group][key])

      if (value === null || value < min || value > max) {
        errors[`${group}.${key}`] = `Enter a whole number from ${min} to ${max}.`
      } else {
        rules[group][key] = value
      }
    }
  }

  // 2. Fields must make sense together. These checks only run on fields that passed step 1.
  const { thresholds, slaHours } = rules

  if (
    thresholds.critical !== undefined &&
    thresholds.high !== undefined &&
    thresholds.critical <= thresholds.high
  ) {
    errors['thresholds.critical'] = 'Must be higher than the High threshold.'
  }

  if (
    thresholds.high !== undefined &&
    thresholds.medium !== undefined &&
    thresholds.high <= thresholds.medium
  ) {
    errors['thresholds.high'] = 'Must be higher than the Medium threshold.'
  }

  const scoringFieldsAreValid = !Object.keys(errors).some(
    (field) => field.startsWith('weights.') || field.startsWith('categoryBonus.'),
  )

  if (
    scoringFieldsAreValid &&
    thresholds.critical !== undefined &&
    !errors['thresholds.critical']
  ) {
    const maxScore = calculateMaxScore(rules)
    if (thresholds.critical > maxScore) {
      errors['thresholds.critical'] =
        `Higher than the highest possible score (${maxScore}), so nothing could ever be Critical.`
    }
  }

  // A more urgent priority must never get a longer deadline
  for (let index = 1; index < PRIORITY_ORDER.length; index += 1) {
    const moreUrgent = PRIORITY_ORDER[index - 1]
    const current = PRIORITY_ORDER[index]
    const shorter = slaHours[moreUrgent]
    const longer = slaHours[current]

    if (shorter !== undefined && longer !== undefined && longer <= shorter) {
      errors[`slaHours.${current}`] = `Must be longer than the ${moreUrgent} deadline.`
    }
  }

  return { valid: Object.keys(errors).length === 0, errors, rules }
}