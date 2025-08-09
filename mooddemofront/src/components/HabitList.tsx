import type { Habit } from '../api'
import HabitCard from './HabitCard'

type Props = { items: Habit[] }

export default function HabitList({ items }: Props) {
  if (!items.length) return (
    <div className="alert alert-empty fade-in" role="status">
      No habits yet 💤 — create your first habit above.
    </div>
  )
  return (
    <div>
      {items.map(h => (
        <HabitCard key={h.id} habit={h} />
      ))}
    </div>
  )
}
