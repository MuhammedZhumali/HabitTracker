import { useState } from 'react'
import type { Habit } from '../api'
import HabitLogPanel from './HabitLogPanel'

type Props = { habit: Habit }

export default function HabitCard({ habit }: Props) {
  const [expanded, setExpanded] = useState(false)
  return (
    <article className="card" aria-expanded={expanded}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <h2 style={{ margin: 0 }}>{habit.title}</h2>
            <span className="text-muted" style={{ fontSize: 12, border: '1px solid var(--border)', padding: '2px 6px', borderRadius: 999 }}>{habit.schedule}</span>
          </div>
          {habit.description && (
            <div style={{ marginTop: 4 }}>{habit.description}</div>
          )}
          <div className="text-muted" style={{ fontSize: 12, marginTop: 6 }}>Created: {new Date(habit.createdAt).toLocaleString()}</div>
        </div>
        <div className="row" style={{ alignSelf: 'flex-start' }}>
          <button className="btn btn-sm" onClick={() => setExpanded(s => !s)} aria-controls={`logs-${habit.id}`} aria-expanded={expanded}>
            {expanded ? 'Hide Logs' : 'Show Logs'}
          </button>
        </div>
      </div>

      {expanded && (
        <div id={`logs-${habit.id}`} style={{ marginTop: 8 }}>
          <HabitLogPanel habitId={habit.id} />
        </div>
      )}
    </article>
  )}

