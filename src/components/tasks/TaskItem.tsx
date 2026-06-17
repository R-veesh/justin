import { motion } from 'framer-motion'
import type { Task } from '../../types'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { useTask } from '../../hooks/useTask'
import { SubtaskList } from './SubtaskList'

interface TaskItemProps {
  task: Task
}

const statusColors: Record<Task['status'], 'default' | 'success' | 'warning' | 'info'> = {
  idle: 'default',
  running: 'info',
  paused: 'warning',
  completed: 'success',
}

export function TaskItem({ task }: TaskItemProps) {
  const { startTask, pauseTask, resumeTask, completeTask } = useTask()

  const subtaskProgress =
    task.subtasks.length > 0
      ? Math.round(
          (task.subtasks.filter((s) => s.completed).length / task.subtasks.length) * 100,
        )
      : 0

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1 min-w-0">
          <h3 className="text-sm font-semibold text-zinc-100 truncate">
            {task.title}
          </h3>
          {task.description && (
            <p className="text-xs text-zinc-500 line-clamp-2">{task.description}</p>
          )}
        </div>
        <Badge variant={statusColors[task.status]}>{task.status}</Badge>
      </div>

      {task.subtasks.length > 0 && (
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <div className="h-1.5 flex-1 rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all"
              style={{ width: `${subtaskProgress}%` }}
            />
          </div>
          <span>{subtaskProgress}%</span>
        </div>
      )}

      <SubtaskList taskId={task.id} subtasks={task.subtasks} />

      <div className="flex flex-wrap gap-2">
        {task.status === 'idle' && (
          <Button size="sm" onClick={() => startTask(task.id)}>
            Start
          </Button>
        )}
        {task.status === 'running' && (
          <>
            <Button size="sm" variant="secondary" onClick={() => pauseTask(task.id)}>
              Pause
            </Button>
            <Button size="sm" variant="danger" onClick={() => completeTask(task.id)}>
              Complete
            </Button>
          </>
        )}
        {task.status === 'paused' && (
          <>
            <Button size="sm" onClick={() => resumeTask(task.id)}>
              Resume
            </Button>
            <Button size="sm" variant="danger" onClick={() => completeTask(task.id)}>
              Complete
            </Button>
          </>
        )}
      </div>
    </motion.div>
  )
}
