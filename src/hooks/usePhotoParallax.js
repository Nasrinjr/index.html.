import { useEffect, useRef } from 'react'

const MAX_SHIFT = 12
const SCALE = 1.06

/**
 * Very small pointer parallax on the hero photograph — depth only, never a
 * scene animation and never driven by scrolling. Skipped for touch pointers and
 * reduced-motion visitors, where the photo stays perfectly still.
 */
export function usePhotoParallax(sectionRef) {
  const photoRef = useRef(null)

  useEffect(() => {
    const photo = photoRef.current
    const section = sectionRef.current
    if (!photo || !section) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let frame = 0

    const render = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      photo.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(
        2
      )}px, 0) scale(${SCALE})`
      const settled =
        Math.abs(targetX - currentX) < 0.05 && Math.abs(targetY - currentY) < 0.05
      frame = settled ? 0 : requestAnimationFrame(render)
    }

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    const onMove = (event) => {
      // Mouse pointers only; touch scrolling never moves the photograph.
      if (event.pointerType && event.pointerType !== 'mouse') return
      const rect = section.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * -2 * MAX_SHIFT
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * -2 * MAX_SHIFT
      queue()
    }

    const onLeave = () => {
      targetX = 0
      targetY = 0
      queue()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [sectionRef])

  return photoRef
}
