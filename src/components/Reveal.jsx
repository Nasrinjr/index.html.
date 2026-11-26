import { useEffect, useRef, useState } from 'react'

/**
 * Gentle fade-up when the block enters the viewport. Uses IntersectionObserver
 * plus a scroll fallback so fast/programmatic jumps can never leave a block
 * invisible.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    let shown = false
    let observer = null
    let frame = 0

    const show = () => {
      if (shown) return
      shown = true
      setInView(true)
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }

    const isVisible = () => {
      const rect = el.getBoundingClientRect()
      return rect.top < window.innerHeight * 0.95 && rect.bottom > -60
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (isVisible()) show()
      })
    }

    if (isVisible()) {
      show()
      return undefined
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) show()
      },
      { threshold: 0.01, rootMargin: '0px 0px -5% 0px' }
    )
    observer.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
