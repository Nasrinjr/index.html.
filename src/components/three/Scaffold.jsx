import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createGalvanizedMaps } from './textures.js'

const BAY = 2.6
const LEVEL = 2.0
const BAYS = 5
const LEVELS = 6
const ROW_Z = 1.05
const WIDTH = BAYS * BAY
const X0 = -WIDTH / 2

const UP = new THREE.Vector3(0, 1, 0)
const clamp01 = (value) => Math.min(1, Math.max(0, value))

function revealAt(progress, start, span = 0.09) {
  const raw = clamp01((progress - start) / span)
  return raw * raw * (3 - 2 * raw)
}

/**
 * Geometry for one face of tube-and-coupler scaffolding: standards (verticals),
 * ledgers (long horizontals), transoms (depth ties), diagonal braces, timber
 * boards and couplers at every node.
 */
function buildParts() {
  const tubes = []
  const planks = []
  const couplers = []

  const xs = Array.from({ length: BAYS + 1 }, (_, i) => X0 + i * BAY)
  const ys = Array.from({ length: LEVELS + 1 }, (_, i) => i * LEVEL)
  const rows = [0, ROW_Z]

  const pushTube = (ax, ay, az, bx, by, bz, reveal) => {
    const start = new THREE.Vector3(ax, ay, az)
    const end = new THREE.Vector3(bx, by, bz)
    const dir = end.clone().sub(start)
    const len = dir.length()
    dir.normalize()
    tubes.push({
      start,
      dir,
      len,
      reveal,
      quaternion: new THREE.Quaternion().setFromUnitVectors(UP, dir),
    })
  }

  // standards
  for (const x of xs) {
    for (const z of rows) {
      pushTube(x, 0, z, x, LEVELS * LEVEL, z, -1)
    }
  }

  // ledgers along the facade
  ys.forEach((y) => {
    for (const z of rows) {
      pushTube(X0, y, z, X0 + WIDTH, y, z, -1)
    }
  })

  // transoms connecting the two rows
  ys.forEach((y) => {
    for (const x of xs) {
      pushTube(x, y, 0, x, y, ROW_Z, -1)
    }
  })

  // diagonal braces on the outer face, alternating bays
  for (let levelIndex = 0; levelIndex < LEVELS; levelIndex += 1) {
    for (let bay = 0; bay < BAYS; bay += 1) {
      if ((bay + levelIndex) % 2 !== 0) continue
      pushTube(xs[bay], ys[levelIndex], ROW_Z, xs[bay + 1], ys[levelIndex + 1], ROW_Z, -1)
    }
  }

  // timber working decks are laid in as the scroll sequence progresses
  ys.slice(1).forEach((y, levelIndex) => {
    for (let board = 0; board < 3; board += 1) {
      planks.push({
        x: X0,
        y: y + 0.075,
        z: 0.26 + board * 0.26,
        len: WIDTH,
        reveal: 0.3 + levelIndex * 0.06,
      })
    }
  })

  // couplers at every node
  ys.forEach((y) => {
    for (const x of xs) {
      for (const z of rows) {
        couplers.push({
          position: new THREE.Vector3(x, y + (y === 0 ? 0.22 : 0), z),
          reveal: -1,
        })
      }
    }
  })

  // a bundle of spare tubes resting on the ground beside the structure
  const bundle = []
  for (let i = 0; i < 7; i += 1) {
    for (let j = 0; j < 2; j += 1) {
      bundle.push({
        position: new THREE.Vector3(X0 + WIDTH + 3.2, 0.06 + j * 0.1, 2.4 + i * 0.11),
        quaternion: new THREE.Quaternion().setFromUnitVectors(UP, new THREE.Vector3(1, 0, 0)),
        len: 5.6,
      })
    }
  }

  return { tubes, planks, couplers, bundle }
}

export default function Scaffold({ progressRef, high = true }) {
  const parts = useMemo(buildParts, [])
  const roughnessMap = useMemo(() => createGalvanizedMaps(), [])
  const tubesRef = useRef(null)
  const planksRef = useRef(null)
  const couplersRef = useRef(null)
  const bundleRef = useRef(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const lastProgress = useRef(-1)

  useFrame(() => {
    const progress = progressRef.current
    if (Math.abs(progress - lastProgress.current) < 0.0004) return
    lastProgress.current = progress

    const tubes = tubesRef.current
    if (tubes) {
      for (let i = 0; i < parts.tubes.length; i += 1) {
        const item = parts.tubes[i]
        const scale = Math.max(0.0001, revealAt(progress, item.reveal))
        const length = item.len * scale
        dummy.position.copy(item.start).addScaledVector(item.dir, length / 2)
        dummy.quaternion.copy(item.quaternion)
        dummy.scale.set(1, length, 1)
        dummy.updateMatrix()
        tubes.setMatrixAt(i, dummy.matrix)
      }
      tubes.instanceMatrix.needsUpdate = true
    }

    const planks = planksRef.current
    if (planks) {
      for (let i = 0; i < parts.planks.length; i += 1) {
        const item = parts.planks[i]
        const scale = Math.max(0.0001, revealAt(progress, item.reveal))
        dummy.position.set(item.x + (item.len * scale) / 2, item.y, item.z)
        dummy.quaternion.identity()
        dummy.scale.set(item.len * scale, 0.045, 0.23)
        dummy.updateMatrix()
        planks.setMatrixAt(i, dummy.matrix)
      }
      planks.instanceMatrix.needsUpdate = true
    }

    const couplers = couplersRef.current
    if (couplers) {
      for (let i = 0; i < parts.couplers.length; i += 1) {
        const item = parts.couplers[i]
        const scale = Math.max(0.0001, revealAt(progress, item.reveal, 0.06))
        dummy.position.copy(item.position)
        dummy.quaternion.identity()
        dummy.scale.setScalar(scale)
        dummy.updateMatrix()
        couplers.setMatrixAt(i, dummy.matrix)
      }
      couplers.instanceMatrix.needsUpdate = true
    }
  })

  // static bundle of spare tubes
  const bundleMatrices = useMemo(() => {
    return parts.bundle.map((item) => {
      const object = new THREE.Object3D()
      object.position.copy(item.position)
      object.quaternion.copy(item.quaternion)
      object.scale.set(1, item.len, 1)
      object.updateMatrix()
      return object.matrix.clone()
    })
  }, [parts.bundle])

  return (
    <group>
      <instancedMesh
        ref={tubesRef}
        args={[undefined, undefined, parts.tubes.length]}
        castShadow={high}
        receiveShadow={high}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.058, 0.058, 1, 8, 1]} />
        <meshStandardMaterial
          color="#b7c0c9"
          metalness={0.93}
          roughness={0.42}
          roughnessMap={roughnessMap}
          bumpMap={roughnessMap}
          bumpScale={0.012}
          envMapIntensity={1.25}
        />
      </instancedMesh>

      <instancedMesh
        ref={couplersRef}
        args={[undefined, undefined, parts.couplers.length]}
        castShadow={high}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.092, 0.092, 0.19, 8, 1]} />
        <meshStandardMaterial
          color="#98a1aa"
          metalness={0.88}
          roughness={0.46}
          roughnessMap={roughnessMap}
          envMapIntensity={1.1}
        />
      </instancedMesh>

      <instancedMesh
        ref={planksRef}
        args={[undefined, undefined, parts.planks.length]}
        castShadow={high}
        receiveShadow={high}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#8b6b46" roughness={0.85} metalness={0.03} />
      </instancedMesh>

      <instancedMesh
        ref={bundleRef}
        args={[undefined, undefined, parts.bundle.length]}
        castShadow={high}
        frustumCulled={false}
        onUpdate={(mesh) => {
          bundleMatrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix))
          mesh.instanceMatrix.needsUpdate = true
        }}
      >
        <cylinderGeometry args={[0.055, 0.055, 1, 10, 1]} />
        <meshStandardMaterial
          color="#aeb7c0"
          metalness={0.92}
          roughness={0.45}
          roughnessMap={roughnessMap}
          envMapIntensity={1.15}
        />
      </instancedMesh>
    </group>
  )
}
