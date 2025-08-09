import { useEffect, useState } from 'react'
import { type Habit, listHabits } from './api'
import HabitForm from './components/HabitForm'
import HabitList from './components/HabitList'
import Layout from './components/Layout'

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    try {
      setLoading(true); setError(null)
      const data = await listHabits(false)
      setHabits(data)
    } catch (err: any) {
      setError(err?.message || 'Failed to load')
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  return (
    <Layout
      title="Habit Tracker"
      rightSlot={
        <button className="btn btn-sm" onClick={() => void load()} disabled={loading} title="Reload">
          🔄 {loading ? 'Loading…' : 'Reload'}
        </button>
      }
    >
      <HabitForm onCreated={(h) => setHabits(prev => [h, ...prev])} />
      {loading ? (
        <div className="card">Loading…</div>
      ) : error ? (
        <div className="alert alert-error row" role="alert">
          <span>Failed to load: {error}</span>
          <span style={{ marginLeft: 'auto' }} />
          <button className="btn btn-sm" onClick={() => void load()}>Retry</button>
        </div>
      ) : (
        <HabitList items={habits} />
      )}
    </Layout>
  )
}
