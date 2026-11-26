import { useMemo } from 'react'
import * as THREE from 'three'
import { createFacadeMaps, createSeededRandom } from './textures.js'

export function Building() {
  const { map, emissiveMap } = useMemo(() => createFacadeMaps(), [])

  return (
    <group>
      <mesh position={[0, 5.5, -7]} castShadow receiveShadow>
        <boxGeometry args={[34, 11, 12]} />
        <meshStandardMaterial
          map={map}
          emissiveMap={emissiveMap}
          emissive="#ffb877"
          emissiveIntensity={0.7}
          roughness={0.88}
          metalness={0.08}
        />
      </mesh>

      {/* parapet */}
      <mesh position={[0, 11.3, -7]} castShadow>
        <boxGeometry args={[34.6, 0.6, 12.6]} />
        <meshStandardMaterial color="#2a3341" roughness={0.85} />
      </mesh>

      {/* neighbouring blocks for depth */}
      <mesh position={[30, 9, -26]}>
        <boxGeometry args={[20, 18, 16]} />
        <meshStandardMaterial color="#1a2230" roughness={0.95} />
      </mesh>
      <mesh position={[-30, 7, -30]}>
        <boxGeometry args={[18, 14, 16]} />
        <meshStandardMaterial color="#172030" roughness={0.95} />
      </mesh>

      {/* kerb along the site edge */}
      <mesh position={[0, 0.11, 5.2]} receiveShadow>
        <boxGeometry args={[44, 0.22, 1.4]} />
        <meshStandardMaterial color="#2b313b" roughness={0.92} metalness={0.1} />
      </mesh>
    </group>
  )
}

export function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[500, 500]} />
      <meshStandardMaterial color="#191d26" roughness={0.62} metalness={0.3} envMapIntensity={0.7} />
    </mesh>
  )
}

export function Skyline() {
  const blocks = useMemo(() => {
    const random = createSeededRandom(20261126)
    return Array.from({ length: 20 }, () => {
      const angle = random() * Math.PI * 2
      const radius = 95 + random() * 85
      const width = 12 + random() * 18
      const depth = 12 + random() * 18
      const height = 8 + random() * 24
      return {
        position: [Math.cos(angle) * radius, height / 2, Math.sin(angle) * radius - 30],
        size: [width, height, depth],
      }
    })
  }, [])

  return (
    <group>
      {blocks.map((block, index) => (
        <mesh key={index} position={block.position}>
          <boxGeometry args={block.size} />
          <meshStandardMaterial color="#2a3444" roughness={0.95} metalness={0.05} />
        </mesh>
      ))}
    </group>
  )
}

export function Crane() {
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: '#28313f', roughness: 0.9 }), [])

  return (
    <group position={[-38, 0, -62]} rotation={[0, 0.5, 0]}>
      <mesh position={[0, 13, 0]} material={dark}>
        <boxGeometry args={[0.7, 26, 0.7]} />
      </mesh>
      <mesh position={[8, 25.6, 0]} material={dark}>
        <boxGeometry args={[18, 0.4, 0.4]} />
      </mesh>
      <mesh position={[-4.5, 25.1, 0]} material={dark}>
        <boxGeometry args={[6, 0.35, 0.35]} />
      </mesh>
      <mesh position={[5.5, 21.4, 0]} material={dark}>
        <boxGeometry args={[0.08, 8.4, 0.08]} />
      </mesh>
      <mesh position={[5.5, 17.1, 0]} material={dark}>
        <boxGeometry args={[0.9, 0.9, 0.9]} />
      </mesh>
    </group>
  )
}
