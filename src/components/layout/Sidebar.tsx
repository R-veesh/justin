import { motion } from 'framer-motion'
import { useStore } from '../../store/useStore'
import { useTask } from '../../hooks/useTask'

const panels = [
  { key: 'today' as const, label: 'Today Tasks' },
  { key: 'completed' as const, label: 'Completed' },
  { key: 'logs' as const, label: 'Logs' },
]

export function Sidebar() {
  const activePanel = useStore((s) => s.activePanel)
  const setPanel = useStore((s) => s.setPanel)
  const { todayTasks, completedTasks } = useTask()

  return (
    <aside className="w-56 shrink-0 border-r border-zinc-800 bg-zinc-950 flex flex-col">
      <div className="p-4 border-b border-zinc-800">
        <h1 className="text-base font-bold text-zinc-100 tracking-tight">
          Justin
        </h1>
        <p className="text-xs text-zinc-600 mt-0.5">Task Log Tracker</p>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {panels.map((p) => {
          const isActive = activePanel === p.key
          const count =
            p.key === 'today'
              ? todayTasks.length
              : p.key === 'completed'
                ? completedTasks.length
                : null
          return (
            <button
              key={p.key}
              onClick={() => setPanel(p.key)}
              className={`relative w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                isActive
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-highlight"
                  className="absolute inset-0 rounded-lg bg-zinc-800"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{p.label}</span>
              {count !== null && (
                <span className="relative z-10 text-xs text-zinc-600">
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      <div className="p-3 border-t border-zinc-800">
        <p className="text-xs text-zinc-700">
          v1.0 &middot; Intern Dashboard
        </p>
      </div>
    </aside>
  )
}
