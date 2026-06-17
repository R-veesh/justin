export interface Subtask {
  id: string
  title: string
  completed: boolean
}

export interface Task {
  id: string
  title: string
  description: string
  subtasks: Subtask[]
  status: 'idle' | 'running' | 'paused' | 'completed'
  startTime: number | null
  endTime: number | null
  elapsedTime: number
  createdAt: number
}

export interface Break {
  id: string
  type: 'tea' | 'lunch'
  startTime: number
  endTime: number | null
}

export interface DailyLog {
  id: string
  timestamp: number
  activity: string
  taskName: string | null
}

export type AppStatus = 'working' | 'break' | 'idle'

export interface Toast {
  id: string
  message: string
  type: 'info' | 'success' | 'warning'
}
