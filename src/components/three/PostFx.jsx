import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'

export default function PostFx() {
  return (
    <EffectComposer disableNormalPass multisampling={0}>
      <Bloom
        intensity={0.42}
        luminanceThreshold={0.82}
        luminanceSmoothing={0.28}
        mipmapBlur
      />
      <Vignette offset={0.26} darkness={0.58} />
    </EffectComposer>
  )
}
