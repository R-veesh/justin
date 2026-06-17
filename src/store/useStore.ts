import { create } from 'zustand'
import type { Task, Break, DailyLog, AppStatus, Toast } from '../types'

function uid(): string {
  return crypto.randomUUID()
}

interface AppState {
  tasks: Task[]
  currentTaskId: string | null
  breaks: Break[]
  dailyLogs: DailyLog[]
  toasts: Toast[]
  appStatus: AppStatus
  activePanel: 'today' | 'completed' | 'logs'

  addTask: (title: string, description: string) => void
  startTask: (id: string) => void
  pauseTask: (id: string) => void
  resumeTask: (id: string) => void
  completeTask: (id: string) => void
  addSubtask: (taskId: string, title: string) => void
  toggleSubtask: (taskId: string, subtaskId: string) => void

  startBreak: (type: 'tea' | 'lunch') => void
  endBreak: () => void

  setPanel: (panel: 'today' | 'completed' | 'logs') => void
  addToast: (message: string, type: Toast['type']) => void
  removeToast: (id: string) => void
}

function addLog(
  logs: DailyLog[],
  activity: string,
  taskName: string | null,
): DailyLog[] {
  return [
    ...logs,
    {
      id: uid(),
      timestamp: Date.now(),
      activity,
      taskName,
    },
  ]
}

export const useStore = create<AppState>((set, get) => ({
  tasks: [],
  currentTaskId: null,
  breaks: [],
  dailyLogs: [],
  toasts: [],
  appStatus: 'idle',
  activePanel: 'today',

  addTask: (title, description) => {
    const task: Task = {
      id: uid(),
      title,
      description,
      subtasks: [],
      status: 'idle',
      startTime: null,
      endTime: null,
      elapsedTime: 0,
      createdAt: Date.now(),
    }
    set((s) => ({
      tasks: [...s.tasks, task],
      dailyLogs: addLog(s.dailyLogs, `Task created: "${title}"`, title),
      appStatus: 'working',
    }))
    get().addToast(`Task "${title}" created`, 'info')
  },

  startTask: (id) => {
    set((s) => {
      const task = s.tasks.find((t) => t.id === id)
      if (!task || task.status === 'completed') return s
      const now = Date.now()
      return {
        tasks: s.tasks.map((t) =>
          t.id === id
            ? { ...t, status: 'running' as const, startTime: t.startTime ?? now, elapsedTime: t.elapsedTime }
            : t.id !== id && t.status === 'running'
              ? { ...t, status: 'paused' as const }
              : t,
        ),
        currentTaskId: id,
        appStatus: 'working' as AppStatus,
        dailyLogs: addLog(s.dailyLogs, `Started task: "${task.title}"`, task.title),
      }
    })
  },

  pauseTask: (id) => {
    set((s) => {
      const task = s.tasks.find((t) => t.id === id)
      if (!task || task.status !== 'running') return s
      const now = Date.now()
      const additional = task.startTime ? now - task.startTime : 0
      return {
        tasks: s.tasks.map((t) =>
          t.id === id
            ? { ...t, status: 'paused' as const, elapsedTime: t.elapsedTime + additional, startTime: null }
            : t,
        ),
        currentTaskId: null,
        dailyLogs: addLog(s.dailyLogs, `Paused task: "${task.title}"`, task.title),
      }
    })
  },

  resumeTask: (id) => {
    set((s) => {
      const task = s.tasks.find((t) => t.id === id)
      if (!task) return s
      return {
        tasks: s.tasks.map((t) =>
          t.id === id ? { ...t, status: 'running' as const, startTime: Date.now() } : t,
        ),
        currentTaskId: id,
        appStatus: 'working' as AppStatus,
        dailyLogs: addLog(s.dailyLogs, `Resumed task: "${task.title}"`, task.title),
      }
    })
  },

  completeTask: (id) => {
    set((s) => {
      const task = s.tasks.find((t) => t.id === id)
      if (!task) return s
      const now = Date.now()
      const additional = task.startTime ? now - task.startTime : 0
      return {
        tasks: s.tasks.map((t) =>
          t.id === id
            ? {
                ...t,
                status: 'completed' as const,
                endTime: now,
                elapsedTime: t.elapsedTime + additional,
                startTime: null,
              }
            : t,
        ),
        currentTaskId: null,
        appStatus: 'idle' as AppStatus,
        dailyLogs: addLog(s.dailyLogs, `Completed task: "${task.title}"`, task.title),
      }
    })
    const task = get().tasks.find((t) => t.id === id)
    if (task) get().addToast(`Task "${task.title}" completed!`, 'success')
  },

  addSubtask: (taskId, title) => {
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === taskId
          ? { ...t, subtasks: [...t.subtasks, { id: uid(), title, completed: false }] }
          : t,
      ),
    }))
  },

  toggleSubtask: (taskId, subtaskId) => {
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subtasks: t.subtasks.map((st) =>
                st.id === subtaskId ? { ...st, completed: !st.completed } : st,
              ),
            }
          : t,
      ),
    }))
  },

  startBreak: (type) => {
    const b: Break = { id: uid(), type, startTime: Date.now(), endTime: null }
    set((s) => {
      const currentTask = s.tasks.find((t) => t.status === 'running')
      const updatedTasks = currentTask
        ? s.tasks.map((t) =>
            t.id === currentTask.id
              ? {
                  ...t,
                  status: 'paused' as const,
                  elapsedTime: t.elapsedTime + (t.startTime ? Date.now() - t.startTime : 0),
                  startTime: null,
                }
              : t,
          )
        : s.tasks
      return {
        breaks: [...s.breaks, b],
        appStatus: 'break' as AppStatus,
        currentTaskId: null,
        tasks: updatedTasks,
        dailyLogs: addLog(
          s.dailyLogs,
          `Started ${type} break`,
          currentTask?.title ?? null,
        ),
      }
    })
    get().addToast(`${type === 'tea' ? 'Tea' : 'Lunch'} break started`, 'info')
  },

  endBreak: () => {
    set((s) => {
      const activeBreak = [...s.breaks]
        .reverse()
        .find((b) => b.endTime === null)
      if (!activeBreak) return s
      return {
        breaks: s.breaks.map((b) =>
          b.id === activeBreak.id ? { ...b, endTime: Date.now() } : b,
        ),
        appStatus: 'idle' as AppStatus,
        dailyLogs: addLog(
          s.dailyLogs,
          `Ended ${activeBreak.type} break`,
          null,
        ),
      }
    })
    get().addToast('Break ended, back to work!', 'info')
  },

  setPanel: (panel) => set({ activePanel: panel }),

  addToast: (message, type) => {
    const id = uid()
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }))
    setTimeout(() => get().removeToast(id), 4000)
  },

  removeToast: (id) => {
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
  },
}))
