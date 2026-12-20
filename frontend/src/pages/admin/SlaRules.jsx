import { useState } from 'react'
import { RotateCcw, Save } from 'lucide-react'
import { defaultRules } from '../../data/sampleSlaRules.js'
import {
  SCALE_MAX,
  calculateMaxScore,
  toDraft,
  toRules,
  validateRules,
} from '../../utils/ruleValidation.js'
import '../../components/FormField.css'
import '../../styles/dashboard.css'
import './SlaRules.css'

const thresholdFields = [
  ['critical', 'Critical from'],
  ['high', 'High from'],
  ['medium', 'Medium from'],
]
const priorityNames = ['Critical', 'High', 'Medium', 'Low']
const categoryNames = Object.keys(defaultRules.categoryBonus)

// One labelled number box with an optional unit and an error message
function RuleInput({ id, label, unit, value, error, onChange }) {
  return (
    <div className="rule-input">
      <label className="form-field__label" htmlFor={id}>
        {label}
      </label>
      <div className="rule-input__control">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          className={`form-input rule-input__field ${
            error ? 'rule-input__field--error' : ''
          }`}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
        {unit && <span className="rule-input__unit">{unit}</span>}
      </div>
      {error && (
        <p className="form-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function SlaRules() {
  const [saved, setSaved] = useState(defaultRules)
  const [draft, setDraft] = useState(() => toDraft(defaultRules))
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  const hasChanges = JSON.stringify(draft) !== JSON.stringify(toDraft(saved))
  const problemCount = Object.values(errors).filter(Boolean).length

  const maxScore = calculateMaxScore(toRules(draft))
  const maxScoreText = Number.isNaN(maxScore) ? '-' : maxScore

  // Changes one field of the draft and clears that field's old error
  function handleChange(group, key, value) {
    setDraft((previous) => ({
      ...previous,
      [group]: { ...previous[group], [key]: value },
    }))
    setErrors((previous) => ({ ...previous, [`${group}.${key}`]: undefined }))
    setMessage('')
  }

  function handleSave() {
    const result = validateRules(draft)

    if (!result.valid) {
      setErrors(result.errors)
      setMessage('')
      return
    }

    setSaved(result.rules)
    setDraft(toDraft(result.rules))
    setErrors({})
    setMessage(
      'Rules saved. In this demo they apply to this page only; the backend will use them to score and time every new issue.',
    )
  }

  function handleDiscard() {
    setDraft(toDraft(saved))
    setErrors({})
    setMessage('')
  }

  // Shorthand so each input below stays short
  function field(group, key, label, unit) {
    return (
      <RuleInput
        key={`${group}-${key}`}
        id={`${group}-${key}`}
        label={label}
        unit={unit}
        value={draft[group][key]}
        error={errors[`${group}.${key}`]}
        onChange={(value) => handleChange(group, key, value)}
      />
    )
  }

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1>SLA rules</h1>
          <p className="text-muted">
            Tune how FlowGuard scores issues and how long each priority is
            given to be resolved.
          </p>
        </div>
      </header>

      <section className="card rules-section">
        <h2>How a score is calculated</h2>
        <p className="text-muted">
          score = urgency × urgency weight + impact × impact weight + category
          bonus. Urgency and impact are each rated from 1 to {SCALE_MAX}, so
          with these rules the highest possible score is{' '}
          <strong>{maxScoreText}</strong>.
        </p>
        <div className="rule-fields">
          {field('weights', 'urgency', 'Urgency weight', '× per level')}
          {field('weights', 'impact', 'Impact weight', '× per level')}
        </div>
      </section>

      <section className="card rules-section">
        <h2>Priority levels</h2>
        <p className="text-muted">
          The lowest score that earns each level. Anything below the Medium
          threshold is Low.
        </p>
        <div className="rule-fields">
          {thresholdFields.map(([key, label]) =>
            field('thresholds', key, label, 'points'),
          )}
        </div>
      </section>

      <section className="card rules-section">
        <h2>Response deadlines</h2>
        <p className="text-muted">
          How long a support agent has to resolve an issue of each priority. A
          more urgent priority must have a shorter deadline.
        </p>
        <div className="rule-fields">
          {priorityNames.map((name) =>
            field('slaHours', name, name, 'hours'),
          )}
        </div>
      </section>

      <section className="card rules-section">
        <h2>Category bonus</h2>
        <p className="text-muted">
          Extra points for categories that carry more risk, such as Security or
          Payroll.
        </p>
        <div className="rule-fields">
          {categoryNames.map((name) =>
            field('categoryBonus', name, name, 'points'),
          )}
        </div>
      </section>

      {message && (
        <p className="rules-saved" role="status">
          {message}
        </p>
      )}

      <div className="rules-actions">
        <button
          type="button"
          className="btn btn--primary"
          disabled={!hasChanges}
          onClick={handleSave}
        >
          <Save size={18} aria-hidden="true" />
          Save rules
        </button>
        <button
          type="button"
          className="btn btn--secondary"
          disabled={!hasChanges}
          onClick={handleDiscard}
        >
          <RotateCcw size={18} aria-hidden="true" />
          Discard changes
        </button>

        {problemCount > 0 && (
          <span className="rules-problems" role="alert">
            Fix {problemCount} {problemCount === 1 ? 'problem' : 'problems'}{' '}
            before saving.
          </span>
        )}
        {problemCount === 0 && hasChanges && (
          <span className="rules-dirty">You have unsaved changes.</span>
        )}
      </div>

      <p className="text-muted demo-note">
        Demo mode: rules are not stored yet. The backend will keep them in the
        database and write every change to the audit log.
      </p>
    </>
  )
}

export default SlaRules