import { useRef } from 'react'
import HeroCopy from './HeroCopy.jsx'
import { usePhotoParallax } from '../hooks/usePhotoParallax.js'

/**
 * Photographic hero. One real construction photograph, already showing a worker
 * positioning a steel tube, held still: no scene sequence, no assembly animation.
 * The only motion is a few pixels of pointer parallax on capable devices.
 */
export default function Stage({ onConsult }) {
  const sectionRef = useRef(null)
  const photoRef = usePhotoParallax(sectionRef)

  return (
    <section
      id="home"
      className="stage"
      ref={sectionRef}
      aria-label="اجرای داربست فلزی لوله و بست"
    >
      <div className="stage__media">
        <img
          ref={photoRef}
          className="stage__photo"
          src="/images/svc-3.jpg"
          alt="کارگر داربست با کلاه ایمنی در حال جایگذاری لوله فولادی روی سازه لوله و بست"
          width="1500"
          height="2251"
          fetchPriority="high"
        />
        <span className="stage__grade" aria-hidden="true" />
        <span className="stage__vignette" aria-hidden="true" />
      </div>

      <div className="stage__overlay">
        <div className="container stage__inner">
          <HeroCopy onConsult={onConsult} />

          <figure className="stage__caption">
            <span className="stage__caption-index">کارگاه اجرا</span>
            <figcaption>جایگذاری لوله فولادی در سازه لوله و بست</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
