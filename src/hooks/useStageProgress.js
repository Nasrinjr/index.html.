import { useEffect, useRef } from 'react'

/**
 * Tracks scroll progress through a tall "stage" section.
 * Writes the raw 0..1 progress into a ref (consumed per-frame by the 3D rig)
 * and reports the active scene index through a callback, so React only
 * re-renders when the scene actually changes.
 */
export function useStageProgress(sectionRef, boundaries, onStageChange, onActiveChange) {
  const progressRef = useRef(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    let frame = 0
    let lastStage = -1
    let lastActive = null

    const measure = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const raw = total > 0 ? -rect.top / total : 0
      const progress = Math.min(1, Math.max(0, raw))
      progressRef.current = progress
      el.style.setProperty('--stage-progress', progress.toFixed(4))

      let stage = 0
      for (let i = boundaries.length - 1; i >= 0; i -= 1) {
        if (progress >= boundaries[i]) {
          stage = i
          break
        }
      }
      if (stage !== lastStage) {
        lastStage = stage
        onStageChange?.(stage)
      }

      const active = rect.bottom > 0 && rect.top < window.innerHeight
      if (active !== lastActive) {
        lastActive = active
        onActiveChange?.(active)
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [sectionRef, boundaries, onStageChange, onActiveChange])

  return progressRef
}
