import axios from 'axios'
const apiBase = import.meta.env.VITE_API_BASE || '/api'
const api = axios.create({ baseURL: apiBase })

export type Habit = {
  id: string
  title: string
  description?: string
  schedule: string
  createdAt: string
  archived: boolean
}

export type CreateHabitRequest = {
  title: string
  description?: string
  schedule?: string
}

export async function listHabits(includeArchived = false): Promise<Habit[]> {
  const { data } = await api.get('/habits', { params: { includeArchived } })
  if (Array.isArray(data)) return data
  if (data && Array.isArray((data as any).items)) return (data as any).items
  if (data && Array.isArray((data as any).habits)) return (data as any).habits
  // Fallback to empty list if API shape is unexpected
  if (typeof console !== 'undefined') {
    // eslint-disable-next-line no-console
    console.warn('Unexpected listHabits response shape', data)
  }
  return []
}

export async function createHabit(req: CreateHabitRequest): Promise<Habit> {
  const { data } = await api.post('/habits', req)
  const maybe = (data as any)
  if (maybe && typeof maybe === 'object') {
    if (maybe.habit) return maybe.habit as Habit
    if (maybe.data) return maybe.data as Habit
  }
  return data as Habit
}

// Habit Log API
export type HabitLogStatus = 'DONE' | 'SKIP' | 'FAIL'

export type HabitLog = {
  id: string
  habitId: string
  date: string // ISO LocalDate (YYYY-MM-DD)
  status: HabitLogStatus
  note?: string
  updatedAt: string // ISO Instant
}

export type CreateHabitLogRequest = {
  date: string // YYYY-MM-DD
  status: HabitLogStatus
  note?: string
}

export async function listHabitLogs(
  habitId: string,
  from: string,
  to: string
): Promise<HabitLog[]> {
  const { data } = await api.get(`/habits/${habitId}/logs`, { params: { from, to } })
  if (Array.isArray(data)) return data
  if (data && Array.isArray((data as any).items)) return (data as any).items
  return []
}

export async function createHabitLog(
  habitId: string,
  req: CreateHabitLogRequest
): Promise<HabitLog> {
  const { data } = await api.post(`/habits/${habitId}/logs`, req)
  const maybe = data as any
  if (maybe && typeof maybe === 'object') {
    if (maybe.log) return maybe.log as HabitLog
    if (maybe.data) return maybe.data as HabitLog
  }
  return data as HabitLog
}
