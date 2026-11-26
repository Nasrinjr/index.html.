import { useEffect, useState } from 'react'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener?.('change', update)
    return () => query.removeEventListener?.('change', update)
  }, [])

  return reduced
}

export function useWebGLSupport() {
  const [supported, setSupported] = useState(null)

  useEffect(() => {
    let result = false
    try {
      const canvas = document.createElement('canvas')
      result = Boolean(
        canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl')
      )
    } catch {
      result = false
    }
    setSupported(result)
  }, [])

  return supported
}

export function useRenderQuality() {
  const [quality] = useState(() => {
    if (typeof window === 'undefined') return 'high'
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const small = window.innerWidth < 820
    const cores = navigator.hardwareConcurrency || 4
    const memory = navigator.deviceMemory || 8
    return coarse || small || cores <= 4 || memory <= 4 ? 'low' : 'high'
  })
  return quality
}
