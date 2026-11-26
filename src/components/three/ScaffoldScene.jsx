import { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import Scaffold from './Scaffold.jsx'
import CameraRig from './CameraRig.jsx'
import PostFx from './PostFx.jsx'
import { Building, Crane, Ground, Skyline } from './SiteScene.jsx'
import { createSkyEnvironment } from './textures.js'

export default function ScaffoldScene({ progressRef, quality = 'high', active = true }) {
  const high = quality === 'high'
  const skyEnvironment = useMemo(() => createSkyEnvironment(), [])

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      shadows={high}
      dpr={high ? [1, 1.5] : [1, 1.1]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [16, 7.6, 21], fov: 38, near: 0.1, far: 700 }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.22
        scene.background = skyEnvironment
        scene.environment = skyEnvironment
        scene.backgroundIntensity = 1
        scene.environmentIntensity = 1
      }}
    >
      <fogExp2 attach="fog" args={['#4a5063', 0.0092]} />

      <Suspense fallback={null}>
        <ambientLight intensity={0.4} color="#a8bcd6" />
        <hemisphereLight args={['#8aa8cc', '#2a1f16', 0.9]} />
        <directionalLight
          position={[-42, 13, 27]}
          intensity={3.4}
          color="#ffc08a"
          castShadow={high}
          shadow-mapSize={high ? [1024, 1024] : [512, 512]}
          shadow-camera-near={1}
          shadow-camera-far={110}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={22}
          shadow-camera-bottom={-10}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[30, 15, 24]} intensity={0.85} color="#a9c6ee" />

        <CameraRig progressRef={progressRef} />
        <Scaffold progressRef={progressRef} high={high} />
        <Building />
        <Ground />
        <Skyline />
        <Crane />

        {high && <PostFx />}
      </Suspense>
    </Canvas>
  )
}
