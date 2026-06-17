import { useEffect, useRef, useState } from 'react'
import { useStore } from '../store/useStore'

export function useTimer() {
  const tasks = useStore((s) => s.tasks)
  const currentTaskId = useStore((s) => s.currentTaskId)
  const [now, setNow] = useState(Date.now())
  const raf = useRef<number>(0)

  useEffect(() => {
    const tick = () => {
      setNow(Date.now())
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [])

  const currentTask = tasks.find((t) => t.id === currentTaskId)

  let display = '00:00:00'
  if (currentTask) {
    const elapsed =
      currentTask.elapsedTime +
      (currentTask.status === 'running' && currentTask.startTime
        ? now - currentTask.startTime
        : 0)
    const totalSeconds = Math.floor(elapsed / 1000)
    const h = Math.floor(totalSeconds / 3600)
    const m = Math.floor((totalSeconds % 3600) / 60)
    const s = totalSeconds % 60
    display = [h, m, s].map((v) => String(v).padStart(2, '0')).join(':')
  }

  const progress = currentTask
    ? Math.min(
        ((currentTask.elapsedTime +
          (currentTask.status === 'running' && currentTask.startTime
            ? now - currentTask.startTime
            : 0)) /
          3600000) *
          100,
        100,
      )
    : 0

  return { display, progress, currentTask }
}
