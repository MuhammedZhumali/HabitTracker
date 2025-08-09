import { useEffect, useState } from 'react'
import { createHabit } from '../api'
import type { CreateHabitRequest, Habit } from '../api'

type Props = { onCreated: (h: Habit) => void }

export default function HabitForm({ onCreated }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [schedule, setSchedule] = useState('DAILY')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [showToast, setShowToast] = useState(false)

  const titleTrimmed = title.trim()
  const isTitleValid = titleTrimmed.length >= 3
  const isCustomSchedule = schedule === 'CUSTOM'

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitAttempted(true)
    if (!isTitleValid || isCustomSchedule) return
    setLoading(true); setError(null)
    const payload: CreateHabitRequest = { title, description, schedule }
    try {
      const h = await createHabit(payload)
      onCreated(h)
      // Smooth reset + toast
      setShowToast(true)
      setTitle(''); setDescription(''); setSchedule('DAILY')
      // hide toast after a short delay
      window.setTimeout(() => setShowToast(false), 2200)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to create habit')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="card" onSubmit={submit} aria-describedby="create-habit-help">
      <h3>Create habit</h3>

      {showToast && (
        <div role="status" aria-live="polite" className="row" style={{
          marginBottom: 8,
          background: 'color-mix(in srgb, var(--success) 12%, var(--card))',
          border: '1px solid var(--success)',
          color: 'var(--text)',
          padding: '8px 12px',
          borderRadius: 'var(--radius)'
        }}>
          <span aria-hidden>✅</span>
          <span>Habit added</span>
        </div>
      )}

      <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
        <div style={{ flex: 2, minWidth: 220 }}>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            placeholder="e.g. Morning run"
            value={title}
            onChange={e=>setTitle(e.target.value)}
            aria-invalid={submitAttempted && !isTitleValid}
            aria-describedby="title-help"
            required
            style={submitAttempted && !isTitleValid ? { borderColor: 'var(--danger)' } : undefined}
          />
          <div id="title-help" className="text-muted" style={{ fontSize: 12, marginTop: 4 }}>
            {submitAttempted && !isTitleValid ? 'At least 3 characters' : 'Keep it short and clear'}
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 180 }}>
          <label htmlFor="schedule">Schedule</label>
          <select id="schedule" value={schedule} onChange={e=>setSchedule(e.target.value)} aria-describedby="schedule-help">
            <optgroup label="Presets">
              <option value="DAILY">DAILY</option>
              <option value="WEEKDAYS">WEEKDAYS</option>
              <option value="WEEKENDS">WEEKENDS</option>
              <option value="MON,WED,FRI">MON,WED,FRI</option>
              <option value="TUE,THU,SAT">TUE,THU,SAT</option>
            </optgroup>
            <option value="CUSTOM">Custom…</option>
          </select>
          <div id="schedule-help" className="text-muted" style={{ fontSize: 12, marginTop: 4 }}>
            {isCustomSchedule ? 'Custom schedule is not implemented yet' : 'Choose how often this habit should happen'}
          </div>
        </div>
      </div>

      <div className="row" style={{ gap: 12, marginTop: 8 }}>
        <div style={{ flex: 1, minWidth: 240 }}>
          <label htmlFor="description">Description (optional)</label>
          <input id="description" placeholder="Add a short note" value={description} onChange={e=>setDescription(e.target.value)} />
          <div className="text-muted" style={{ fontSize: 12, marginTop: 4 }} id="create-habit-help">
            Press Enter to add quickly
          </div>
        </div>
        <div className="row" style={{ alignItems: 'flex-end' }}>
          <button className="btn btn-primary" disabled={loading || !isTitleValid || isCustomSchedule}>
            {loading ? 'Saving…' : 'Add'}
          </button>
        </div>
      </div>

      {error && <div style={{color:'var(--danger)', marginTop: 8}} role="alert">{error}</div>}
    </form>
  )
}
