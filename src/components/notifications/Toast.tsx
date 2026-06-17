import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store/useStore'

const typeStyles = {
  info: 'border-indigo-700/50 bg-indigo-900/40 text-indigo-200',
  success: 'border-emerald-700/50 bg-emerald-900/40 text-emerald-200',
  warning: 'border-amber-700/50 bg-amber-900/40 text-amber-200',
}

export function ToastContainer() {
  const toasts = useStore((s) => s.toasts)
  const removeToast = useStore((s) => s.removeToast)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-xs">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            onClick={() => removeToast(t.id)}
            className={`cursor-pointer rounded-xl border px-4 py-3 text-sm shadow-lg backdrop-blur ${typeStyles[t.type]}`}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
