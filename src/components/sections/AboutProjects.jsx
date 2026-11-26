import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight } from '../icons.jsx'
import { PROJECTS } from '../../data/content.js'

export default function AboutProjects() {
  const [expanded, setExpanded] = useState(false)
  const rowRef = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: true })

  const sync = useCallback(() => {
    const el = rowRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const pos = Math.abs(el.scrollLeft)
    setEdges({ start: pos <= 2, end: pos >= max - 2 })
  }, [])

  useEffect(() => {
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [sync])

  const step = (direction) => {
    const el = rowRef.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: 'smooth' })
  }

  return (
    <section id="about" className="about">
      <div className="about__inner">
        <div id="projects" className="about__projects">
          <div className="projects__head">
            <h2 className="projects__title">نمونه پروژه‌ها</h2>
            <div className="projects__nav">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={edges.end}
                aria-label="پروژه‌های قبلی"
              >
                <ChevronRight size={18} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={edges.start}
                aria-label="پروژه‌های بعدی"
              >
                <ChevronLeft size={18} />
              </button>
            </div>
          </div>

          <div className="projects__row" ref={rowRef} onScroll={sync}>
            {PROJECTS.map((project) => (
              <figure className="projects__item" key={project.image}>
                <img
                  src={project.image}
                  alt={project.caption}
                  loading="lazy"
                  width="900"
                  height="900"
                />
              </figure>
            ))}
          </div>
        </div>

        <div className="about__text">
          <span className="eyebrow">درباره ما</span>
          <h2 className="about__title">درباره داربست فلزی فرهاد</h2>
          <p className="about__lead">
            مجموعه داربست فلزی فرهاد از سال ۱۳۸۷ در زمینه اجرای داربست فلزی لوله و بست فعالیت
            دارد.
          </p>
          {expanded && (
            <p className="about__lead">
              خدمات این مجموعه در پروژه‌های ساختمانی، تجاری و صنعتی در تهران، کرج، قزوین و
              شهرهای اطراف ارائه می‌شود و اجرای هر پروژه بر اساس شرایط همان پروژه بررسی می‌گردد.
            </p>
          )}
          <button
            type="button"
            className="btn btn-outline btn-sm about__more"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
          >
            {expanded ? 'بستن توضیحات' : 'بیشتر درباره ما'}
            <ArrowLeft size={16} />
          </button>
        </div>
      </div>

      <div className="about__photo">
        <img
          src="/images/svc-1.jpg"
          alt="نمای نزدیک از اتصال لوله و بست فلزی داربست"
          loading="lazy"
          width="1500"
          height="1000"
        />
      </div>
    </section>
  )
}
