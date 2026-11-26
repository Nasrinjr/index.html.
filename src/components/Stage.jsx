import { useRef, useState } from 'react'
import HeroCopy from './HeroCopy.jsx'
import StageFallback from './StageFallback.jsx'
import ScaffoldScene from './three/ScaffoldScene.jsx'
import { useStageProgress } from '../hooks/useStageProgress.js'
import {
  useReducedMotion,
  useRenderQuality,
  useWebGLSupport,
} from '../hooks/useEnvironment.js'
import { SCENES } from '../data/content.js'

const BOUNDARIES = [0, 0.17, 0.36, 0.53, 0.7, 0.87]

export default function Stage({ onConsult }) {
  const sectionRef = useRef(null)
  const [stage, setStage] = useState(0)
  const [sceneActive, setSceneActive] = useState(true)
  const reducedMotion = useReducedMotion()
  const webgl = useWebGLSupport()
  const quality = useRenderQuality()
  const progressRef = useStageProgress(sectionRef, BOUNDARIES, setStage, setSceneActive)

  if (reducedMotion || webgl === false) {
    return <StageFallback onConsult={onConsult} />
  }

  const activeScene = stage > 0 ? SCENES[stage - 1] : null

  return (
    <section
      id="home"
      className="stage"
      ref={sectionRef}
      aria-label="تجربه سه‌بعدی روایی از اجرای داربست فلزی"
    >
      <div className="stage__sticky">
        <div
          className="stage__canvas"
          role="img"
          aria-label="نمای سه‌بعدی سازه داربست لوله و بست در نور غروب، از نمای کلی تا جزئیات اتصال"
        >
          {webgl && (
            <ScaffoldScene progressRef={progressRef} quality={quality} active={sceneActive} />
          )}
        </div>

        <div className="stage__scrim" aria-hidden="true" />

        <div className="stage__overlay">
          <div className="container">
            <HeroCopy onConsult={onConsult} out={stage > 0} />
          </div>

          <div className={`scene-caption ${activeScene ? 'is-visible' : ''}`}>
            {activeScene && (
              <>
                <span className="scene-caption__index">
                  {activeScene.index} — {activeScene.label}
                </span>
                <h2 className="scene-caption__title">{activeScene.title}</h2>
                <p className="scene-caption__text">{activeScene.text}</p>
              </>
            )}
          </div>

          <div className="progress-rail" aria-hidden="true">
            {SCENES.map((scene, index) => (
              <div
                key={scene.id}
                className={`progress-rail__item ${stage - 1 === index ? 'is-active' : ''}`}
              >
                <span className="progress-rail__dot" />
                <span className="progress-rail__label">{scene.label}</span>
              </div>
            ))}
          </div>

          <div className={`scroll-hint ${stage > 0 ? 'is-hidden' : ''}`}>
            <span>برای مشاهده اجرای سازه اسکرول کنید</span>
            <span className="scroll-hint__line" />
          </div>
        </div>
      </div>
    </section>
  )
}
