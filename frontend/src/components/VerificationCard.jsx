import { useState } from 'react'
import { Check, Star, X } from 'lucide-react'
import PriorityBadge from './PriorityBadge.jsx'
import { formatDuration } from '../utils/time.js'
import './FormField.css'
import './VerificationCard.css'

// One resolution waiting for the employee's decision.
// "onDecide" is a function passed down by the page. The card calls it when a decision is confirmed.
function VerificationCard({ issue, onDecide }) {
  const [mode, setMode] = useState('idle') // 'idle', 'approve' or 'reject'
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const [now] = useState(() => Date.now())

  function openMode(nextMode) {
    setMode(nextMode)
    setError('')
  }

  function handleConfirm() {
    if (mode === 'approve') {
      if (rating === 0) {
        setError('Please rate the resolution from 1 to 5 stars.')
        return
      }
      onDecide(issue, { approved: true, rating, comment: comment.trim() })
      return
    }

    if (comment.trim().length < 10) {
      setError('Explain what is still wrong (at least 10 characters).')
      return
    }
    onDecide(issue, { approved: false, rating: 0, comment: comment.trim() })
  }

  const resolvedAgo = formatDuration(now - new Date(issue.resolvedAt))

  return (
    <article className="card verification-card">
      <header className="verification-card__header">
        <span className="verification-card__id">{issue.id}</span>
        <PriorityBadge level={issue.priority} />
        <span className="verification-card__meta">{issue.category}</span>
      </header>

      <h3>{issue.title}</h3>

      <p className="verification-card__meta">
        Marked resolved by {issue.assignedTo}, {resolvedAgo} ago
      </p>

      <div className="resolution-note">
        <span className="resolution-note__label">Resolution note</span>
        <p>{issue.resolutionNote}</p>
      </div>

      {mode === 'idle' ? (
        <div className="verification-card__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => openMode('approve')}
          >
            <Check size={18} aria-hidden="true" />
            Approve
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => openMode('reject')}
          >
            <X size={18} aria-hidden="true" />
            Reject
          </button>
        </div>
      ) : (
        <div className="decision-form">
          {mode === 'approve' ? (
            <>
              <span className="form-field__label">
                How well was the issue resolved?
              </span>
              <div className="stars" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`star ${value <= rating ? 'star--on' : ''}`}
                    onClick={() => setRating(value)}
                    aria-label={`${value} out of 5`}
                  >
                    <Star size={26} />
                  </button>
                ))}
              </div>
              <label className="form-field__label" htmlFor={`comment-${issue.id}`}>
                Feedback (optional)
              </label>
            </>
          ) : (
            <label className="form-field__label" htmlFor={`comment-${issue.id}`}>
              What is still wrong?
            </label>
          )}

          <textarea
            id={`comment-${issue.id}`}
            className="form-input"
            rows={3}
            placeholder={
              mode === 'approve'
                ? 'Anything the team should know?'
                : 'Describe what still does not work'
            }
            value={comment}
            onChange={(event) => setComment(event.target.value)}
          />

          {error && (
            <p className="form-field__error" role="alert">
              {error}
            </p>
          )}

          <div className="verification-card__actions">
            <button
              type="button"
              className={`btn ${mode === 'approve' ? 'btn--primary' : 'btn--danger'}`}
              onClick={handleConfirm}
            >
              {mode === 'approve' ? 'Confirm approval' : 'Reject and reopen'}
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => openMode('idle')}
            >
              Back
            </button>
          </div>
        </div>
      )}
    </article>
  )
}

export default VerificationCard