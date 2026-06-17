import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store/useStore'
import { useTask } from '../../hooks/useTask'
import { useTimer } from '../../hooks/useTimer'
import { TaskForm } from '../tasks/TaskForm'
import { TaskList } from '../tasks/TaskList'
import { BreakControls } from '../breaks/BreakControls'
import { DailyLog } from '../logs/DailyLog'
import { ExportPanel } from '../export/ExportPanel'

export function MainPanel() {
  const activePanel = useStore((s) => s.activePanel)
  const appStatus = useStore((s) => s.appStatus)
  const { todayTasks, completedTasks } = useTask()
  const { display, progress } = useTimer()

  return (
    <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              appStatus === 'working'
                ? 'bg-emerald-500 animate-pulse'
                : appStatus === 'break'
                  ? 'bg-amber-500'
                  : 'bg-zinc-600'
            }`}
          />
          <span className="text-sm font-medium text-zinc-400 capitalize">
            {appStatus}
          </span>
        </div>
        <div className="text-right">
          <p className="text-2xl font-mono font-bold text-zinc-100 tracking-wider">
            {display}
          </p>
          <div className="mt-1 h-1 w-32 ml-auto rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <BreakControls />

        <AnimatePresence mode="wait">
          {activePanel === 'today' && (
            <motion.div
              key="today"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              className="space-y-4"
            >
              <TaskForm />
              <TaskList tasks={todayTasks} label="Today's Tasks" emptyMessage="No tasks for today yet" />
            </motion.div>
          )}

          {activePanel === 'completed' && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
            >
              <TaskList tasks={completedTasks} label="Completed Tasks" emptyMessage="No completed tasks yet" />
            </motion.div>
          )}

          {activePanel === 'logs' && (
            <motion.div
              key="logs"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              className="space-y-4"
            >
              <DailyLog />
              <ExportPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
