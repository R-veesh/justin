import { useTask } from '../../hooks/useTask'
import { useTimer } from '../../hooks/useTimer'
import { SubtaskList } from '../tasks/SubtaskList'

export function RightPanel() {
  const { currentTask } = useTask()
  const { display } = useTimer()

  return (
    <aside className="w-72 shrink-0 border-l border-zinc-800 bg-zinc-950 flex flex-col">
      <div className="p-4 border-b border-zinc-800">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Task Details
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {!currentTask ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="h-12 w-12 rounded-full bg-zinc-900 flex items-center justify-center mb-3">
              <svg
                className="h-6 w-6 text-zinc-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <p className="text-sm text-zinc-600">No active task</p>
            <p className="text-xs text-zinc-700 mt-1">
              Start a task to see details here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">
                {currentTask.title}
              </h3>
              {currentTask.description && (
                <p className="mt-1 text-xs text-zinc-500">
                  {currentTask.description}
                </p>
              )}
            </div>

            <div className="rounded-xl bg-zinc-900 p-3 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Status</span>
                <span className="text-zinc-300 capitalize">
                  {currentTask.status}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Timer</span>
                <span className="text-zinc-300 font-mono">{display}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Subtasks</span>
                <span className="text-zinc-300">
                  {currentTask.subtasks.filter((s) => s.completed).length} /{' '}
                  {currentTask.subtasks.length}
                </span>
              </div>
            </div>

            <SubtaskList
              taskId={currentTask.id}
              subtasks={currentTask.subtasks}
            />
          </div>
        )}
      </div>
    </aside>
  )
}
