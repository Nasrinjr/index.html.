import { useEffect, useRef } from 'react'

/** Subtle "magnetic" pull toward the pointer while it is near the element. */
export function useMagnetic(strength = 0.22, radius = 50) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onMove = (event) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = event.clientX - cx
      const dy = event.clientY - cy
      const reach = Math.max(rect.width, rect.height) / 2 + radius
      if (Math.hypot(dx, dy) < reach) {
        el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`
      } else {
        el.style.transform = ''
      }
    }

    const reset = () => {
      el.style.transform = ''
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', reset, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', reset)
    }
  }, [strength, radius])

  return ref
}
