import { AnimatePresence } from 'framer-motion'
import type { Task } from '../../types'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  label: string
  emptyMessage?: string
}

export function TaskList({
  tasks,
  label,
  emptyMessage = 'No tasks yet',
}: TaskListProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {label} ({tasks.length})
      </h2>
      {tasks.length === 0 ? (
        <p className="text-sm text-zinc-600 py-4 text-center">{emptyMessage}</p>
      ) : (
        <div className="space-y-2">
          <AnimatePresence>
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
