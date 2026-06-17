import { useStore } from '../store/useStore'
import type { Task } from '../types'

export function useTask() {
  const tasks = useStore((s) => s.tasks)
  const currentTaskId = useStore((s) => s.currentTaskId)
  const addTask = useStore((s) => s.addTask)
  const startTask = useStore((s) => s.startTask)
  const pauseTask = useStore((s) => s.pauseTask)
  const resumeTask = useStore((s) => s.resumeTask)
  const completeTask = useStore((s) => s.completeTask)
  const addSubtask = useStore((s) => s.addSubtask)
  const toggleSubtask = useStore((s) => s.toggleSubtask)

  const currentTask: Task | undefined = tasks.find((t) => t.id === currentTaskId)

  const todayTasks = tasks.filter(
    (t) =>
      t.createdAt >= new Date().setHours(0, 0, 0, 0) &&
      t.status !== 'completed',
  )
  const completedTasks = tasks.filter((t) => t.status === 'completed')

  return {
    tasks,
    currentTask,
    todayTasks,
    completedTasks,
    addTask,
    startTask,
    pauseTask,
    resumeTask,
    completeTask,
    addSubtask,
    toggleSubtask,
  }
}
