import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Camera keyframes: wide establishing shot -> approach -> macro joint ->
// assembly detail -> pull back -> completed structure.
const KEYS = [
  { position: [13.5, 9, 21.5], target: [1.2, 6.4, 0], fov: 42 },
  { position: [11.5, 4.4, 11.5], target: [1.4, 4.6, 0.3], fov: 42 },
  { position: [4.4, 4.3, 4.6], target: [1.3, 3.9, 0.9], fov: 38 },
  { position: [2.1, 3.0, 3.1], target: [1.3, 2.4, 1.0], fov: 34 },
  { position: [9.5, 6.4, 13], target: [0.6, 4.8, 0], fov: 42 },
  { position: [15.5, 10, 19.5], target: [0, 6.2, 0], fov: 38 },
]

const BOUNDS = [0, 0.17, 0.36, 0.53, 0.7, 0.87, 1]

const smoothstep = (value) => value * value * (3 - 2 * value)

export default function CameraRig({ progressRef }) {
  const { camera } = useThree()
  const smooth = useRef(0)
  const position = useMemo(() => new THREE.Vector3(), [])
  const target = useMemo(() => new THREE.Vector3(), [])
  const nextPosition = useMemo(() => new THREE.Vector3(), [])
  const nextTarget = useMemo(() => new THREE.Vector3(), [])
  const lookAt = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const progress = progressRef.current
    smooth.current = THREE.MathUtils.damp(smooth.current, progress, 6, Math.min(delta, 0.1))
    const p = smooth.current

    let index = 0
    while (index < BOUNDS.length - 2 && p > BOUNDS[index + 1]) index += 1
    const span = BOUNDS[index + 1] - BOUNDS[index]
    const raw = span > 0 ? Math.min(1, Math.max(0, (p - BOUNDS[index]) / span)) : 1
    const eased = smoothstep(raw)

    const from = KEYS[index]
    const to = KEYS[Math.min(index + 1, KEYS.length - 1)]

    position.fromArray(from.position)
    nextPosition.fromArray(to.position)
    position.lerp(nextPosition, eased)

    target.fromArray(from.target)
    nextTarget.fromArray(to.target)
    target.lerp(nextTarget, eased)

    // subtle pointer parallax, strongest on the wide opening shot
    const parallax = 1 - Math.min(1, p * 4)
    position.x += state.pointer.x * 0.6 * parallax
    position.y += state.pointer.y * 0.35 * parallax

    camera.position.copy(position)
    lookAt.copy(target)
    camera.lookAt(lookAt)

    const fov = THREE.MathUtils.lerp(from.fov, to.fov, eased)
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov
      camera.updateProjectionMatrix()
    }
  })

  return null
}
