import { useEffect, useMemo, useState } from 'react'
import CalendarStrip from './CalendarStrip'
import {
  type HabitLog,
  type HabitLogStatus,
  createHabitLog,
  listHabitLogs,
} from '../api'

type Props = {
  habitId: string
}

function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10)
}

export default function HabitLogPanel({ habitId }: Props) {
  const today = useMemo(() => new Date(), [])
  const firstOfMonth = useMemo(() => new Date(today.getFullYear(), today.getMonth(), 1), [today])

  const [from, setFrom] = useState<string>(formatDate(firstOfMonth))
  const [to, setTo] = useState<string>(formatDate(today))
  const [logs, setLogs] = useState<HabitLog[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [noteDraft, setNoteDraft] = useState<string>('')
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(today))

  async function load() {
    try {
      setLoading(true); setError(null)
      const data = await listHabitLogs(habitId, from, to)
      setLogs(data)
    } catch (err: any) {
      setError(err?.message || 'Failed to load logs')
    } finally { setLoading(false) }
  }

  useEffect(() => { void load() }, [habitId, from, to])

  async function mark(status: HabitLogStatus, date: string) {
    try {
      const created = await createHabitLog(habitId, { date, status, note: noteDraft || undefined })
      setLogs(prev => {
        const idx = prev.findIndex(l => l.date === created.date)
        if (idx >= 0) {
          const copy = prev.slice()
          copy[idx] = created
          return copy
        }
        return [created, ...prev]
      })
      setNoteDraft('')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to save log')
    }
  }

  // Build list of dates between from..to (inclusive)
  const days: string[] = useMemo(() => {
    const res: string[] = []
    const start = new Date(from)
    const end = new Date(to)
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      res.push(formatDate(d))
    }
    return res
  }, [from, to])

  function logFor(date: string): HabitLog | undefined {
    return logs.find(l => l.date === date)
  }

  return (
    <div className="card" style={{ marginTop: 8 }}>
      <div className="row" style={{ alignItems: 'center', gap: 8 }}>
        <strong>Logs</strong>
        <button className="btn btn-sm" onClick={() => { const t = formatDate(new Date()); setSelectedDate(t); setFrom(formatDate(new Date(today.getFullYear(), today.getMonth(), 1))); setTo(t) }} title="Set to Today">
          📅 Today
        </button>
        <span style={{ marginLeft: 'auto' }} />
        <label>
          From
          <input type="date" value={from} onChange={e => setFrom(e.target.value)} />
        </label>
        <label>
          To
          <input type="date" value={to} onChange={e => setTo(e.target.value)} />
        </label>
      </div>

      <div className="row" style={{ marginTop: 8, gap: 8 }}>
        <input placeholder="Optional note for next mark" value={noteDraft} onChange={e => setNoteDraft(e.target.value)} />
        <button className="btn btn-sm" onClick={() => void load()} disabled={loading}>{loading ? 'Loading…' : 'Refresh'}</button>
      </div>

      {error && <div className="alert alert-error" style={{ marginTop: 8 }} role="alert">{error}</div>}

      {/* Calendar Strip for quick selection in current month */}
      <div style={{ marginTop: 10 }}>
        <CalendarStrip
          month={today.getMonth()}
          year={today.getFullYear()}
          selected={selectedDate}
          markedDates={useMemo(() => logs.reduce<Record<string, HabitLog['status']>>((acc, l) => { acc[l.date] = l.status; return acc }, {}), [logs])}
          onSelect={(iso) => {
            setSelectedDate(iso)
            // If selected date is outside current range, narrow to that day
            if (iso < from || iso > to) { setFrom(iso); setTo(iso) }
          }}
        />
      </div>

      {/* Quick actions for selected date */}
      <div className="row" style={{ marginTop: 8, gap: 6 }}>
        <span className="text-muted" style={{ fontSize: 12 }}>Selected: {selectedDate}</span>
        <span style={{ marginLeft: 'auto' }} />
        <button className="btn btn-success btn-sm" onClick={() => void mark('DONE', selectedDate)}>✅ Done</button>
        <button className="btn btn-warning btn-sm" onClick={() => void mark('SKIP', selectedDate)}>⚠️ Skip</button>
        <button className="btn btn-danger btn-sm" onClick={() => void mark('FAIL', selectedDate)}>❌ Fail</button>
      </div>

      <div style={{ marginTop: 12 }} className="stack-sm">
        {days.map(date => {
          const l = logFor(date)
          const statusDot = l?.status === 'DONE' ? 'var(--success)'
            : l?.status === 'SKIP' ? 'var(--warning)'
            : l?.status === 'FAIL' ? 'var(--danger)'
            : 'var(--border)'
          return (
            <div className="row" key={date} style={{ justifyContent: 'space-between', padding: '6px 0' }}>
              <span style={{ width: 120, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span className="dot" style={{ background: statusDot }} aria-hidden />
                {date}
              </span>
              <span style={{ width: 100 }}>{l?.status ?? '-'}</span>
              <span style={{ flex: 1, opacity: 0.85 }}>{l?.note ?? ''}</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-success btn-sm" onClick={() => void mark('DONE', date)}>
                  ✅ Done
                </button>
                <button className="btn btn-warning btn-sm" onClick={() => void mark('SKIP', date)}>
                  ⚠️ Skip
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => void mark('FAIL', date)}>
                  ❌ Fail
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

