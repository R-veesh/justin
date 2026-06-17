import { useStore } from '../../store/useStore'
import { Button } from '../ui/Button'
import { motion } from 'framer-motion'

export function BreakControls() {
  const appStatus = useStore((s) => s.appStatus)
  const startBreak = useStore((s) => s.startBreak)
  const endBreak = useStore((s) => s.endBreak)

  if (appStatus === 'break') {
    return (
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-amber-800/50 bg-amber-900/20 p-4 space-y-3"
      >
        <p className="text-sm font-medium text-amber-400">On Break</p>
        <Button onClick={endBreak} variant="secondary" className="w-full">
          Resume Work
        </Button>
      </motion.div>
    )
  }

  return (
    <div className="flex gap-2">
      <Button
        variant="secondary"
        size="sm"
        onClick={() => startBreak('tea')}
        className="flex-1"
      >
        Tea Break
      </Button>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => startBreak('lunch')}
        className="flex-1"
      >
        Lunch Break
      </Button>
    </div>
  )
}
