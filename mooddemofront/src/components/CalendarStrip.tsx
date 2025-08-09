import { useMemo } from 'react'

type Props = {
  month: number // 0-11
  year: number
  selected?: string // YYYY-MM-DD
  markedDates?: Record<string, 'DONE' | 'SKIP' | 'FAIL'>
  onSelect: (isoDate: string) => void
}

function toIso(y: number, m: number, d: number): string {
  const mm = String(m + 1).padStart(2, '0')
  const dd = String(d).padStart(2, '0')
  return `${y}-${mm}-${dd}`
}

const weekdayShort = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export default function CalendarStrip({ month, year, selected, markedDates, onSelect }: Props) {
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), [])
  const days = useMemo(() => {
    const first = new Date(year, month, 1)
    const last = new Date(year, month + 1, 0)
    return Array.from({ length: last.getDate() }, (_, i) => {
      const d = new Date(year, month, i + 1)
      return {
        iso: toIso(year, month, i + 1),
        day: i + 1,
        wd: weekdayShort[d.getDay()],
      }
    })
  }, [month, year])

  return (
    <div className="calendar-strip" role="listbox" aria-label="Select date in month">
      {days.map(d => {
        const status = markedDates?.[d.iso]
        const dotColor = status === 'DONE' ? 'var(--success)'
          : status === 'SKIP' ? 'var(--warning)'
          : status === 'FAIL' ? 'var(--danger)'
          : 'transparent'
        return (
          <button
            key={d.iso}
            className="calendar-day"
            role="option"
            aria-selected={selected === d.iso}
            aria-current={d.iso === todayIso ? 'date' : undefined}
            onClick={() => onSelect(d.iso)}
            title={d.iso}
          >
            <span className="day-label">{d.day}</span>
            <span className="day-sub">{d.wd}</span>
            <span className="dot" style={{ background: dotColor, marginTop: 3 }} aria-hidden />
          </button>
        )
      })}
    </div>
  )
}

