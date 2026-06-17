import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Subtask } from '../../types'
import { useTask } from '../../hooks/useTask'

interface SubtaskListProps {
  taskId: string
  subtasks: Subtask[]
}

export function SubtaskList({ taskId, subtasks }: SubtaskListProps) {
  const { addSubtask, toggleSubtask } = useTask()
  const [input, setInput] = useState('')

  const handleAdd = () => {
    if (!input.trim()) return
    addSubtask(taskId, input.trim())
    setInput('')
  }

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
        Subtasks
      </p>
      <div className="space-y-1">
        {subtasks.map((st) => (
          <motion.label
            key={st.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <input
              type="checkbox"
              checked={st.completed}
              onChange={() => toggleSubtask(taskId, st.id)}
              className="h-3.5 w-3.5 rounded border-zinc-600 bg-zinc-800 accent-indigo-500"
            />
            <span
              className={`text-sm ${st.completed ? 'text-zinc-600 line-through' : 'text-zinc-300'}`}
            >
              {st.title}
            </span>
          </motion.label>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          placeholder="Add subtask..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none focus:border-indigo-500"
        />
        <button
          onClick={handleAdd}
          className="rounded-lg bg-zinc-800 px-2.5 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          Add
        </button>
      </div>
    </div>
  )
}
