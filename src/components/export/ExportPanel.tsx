import { useState } from 'react'
import { useStore } from '../../store/useStore'
import { Button } from '../ui/Button'
import { motion } from 'framer-motion'

export function ExportPanel() {
  const tasks = useStore((s) => s.tasks)
  const breaks = useStore((s) => s.breaks)
  const dailyLogs = useStore((s) => s.dailyLogs)
  const [output, setOutput] = useState('')

  const exportJSON = () => {
    const data = { tasks, breaks, dailyLogs }
    setOutput(JSON.stringify(data, null, 2))
  }

  const exportEmail = () => {
    const lines: string[] = ['--- Justin Daily Report ---', '']
    for (const task of tasks.filter((t) => t.status === 'completed')) {
      const duration = Math.floor(task.elapsedTime / 1000)
      const mins = Math.floor(duration / 60)
      lines.push(`[${task.status}] ${task.title} — ${mins} min`)
      for (const st of task.subtasks) {
        lines.push(`  ${st.completed ? '✓' : '○'} ${st.title}`)
      }
    }
    lines.push('')
    lines.push('--- Breaks ---')
    for (const b of breaks) {
      const start = new Date(b.startTime).toLocaleTimeString()
      const end = b.endTime ? new Date(b.endTime).toLocaleTimeString() : 'ongoing'
      lines.push(`${b.type}: ${start} → ${end}`)
    }
    setOutput(lines.join('\n'))
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={exportJSON}>
          Export JSON
        </Button>
        <Button size="sm" variant="secondary" onClick={exportEmail}>
          Export Email
        </Button>
      </div>
      {output && (
        <motion.pre
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-h-64 overflow-auto rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-zinc-400 font-mono whitespace-pre-wrap"
        >
          {output}
        </motion.pre>
      )}
    </div>
  )
}
