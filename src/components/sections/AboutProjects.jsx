import { useState } from 'react'
import Reveal from '../Reveal.jsx'
import { ArrowLeft } from '../icons.jsx'
import { PROJECTS } from '../../data/content.js'

export default function AboutProjects() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about__grid">
          <div className="about__col about__col--about">
            <Reveal className="about__media">
              <img
                src="/images/about-b.jpg"
                alt="نمای نزدیک از لوله‌ها و بست‌های فلزی داربست"
                loading="lazy"
                width="900"
                height="619"
              />
              <span className="about__media-badge">لوله و بست فولادی</span>
            </Reveal>

            <Reveal className="about__body" delay={80}>
              <span className="eyebrow">درباره ما</span>
              <h2 className="section-title">درباره داربست فلزی فرهاد</h2>
              <p className="about__text">
                مجموعه داربست فلزی فرهاد از سال ۱۳۸۷ در زمینه اجرای داربست فلزی لوله و بست فعالیت
                دارد. این مجموعه در پروژه‌های ساختمانی، تجاری، اداری و صنعتی خدمات اجرا و اجاره
                داربست ارائه می‌کند.
              </p>
              {expanded && (
                <p className="about__text">
                  خدمات این مجموعه در تهران، کرج، قزوین و شهرهای اطراف ارائه می‌شود و اجرای هر
                  پروژه بر اساس شرایط و ابعاد همان پروژه بررسی می‌گردد.
                </p>
              )}
              <div className="about__actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setExpanded((value) => !value)}
                  aria-expanded={expanded}
                >
                  {expanded ? 'بستن توضیحات' : 'بیشتر درباره ما'}
                  <ArrowLeft size={18} />
                </button>
              </div>
            </Reveal>
          </div>

          <div id="projects" className="about__col about__col--projects">
            <div className="projects__head">
              <h2 className="projects__title">نمونه پروژه‌ها</h2>
              <span className="projects__hint">تصاویر نمونه</span>
            </div>
            <div className="projects__grid">
              {PROJECTS.map((project, index) => (
                <Reveal
                  as="figure"
                  className="projects__item"
                  key={project.image}
                  delay={index * 70}
                >
                  <img
                    src={project.image}
                    alt={project.caption}
                    loading="lazy"
                    width="900"
                    height="675"
                  />
                  <figcaption className="projects__label">{project.caption}</figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
