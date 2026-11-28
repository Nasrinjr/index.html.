import { useState } from 'react'
import { Link } from '../router.jsx'
import { companyIntro, projects } from '../data/site.js'
import Icon from './Icon.jsx'
import Lightbox from './Lightbox.jsx'

export default function AboutProjects() {
  const [rotation, setRotation] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const ordered = projects.map((_, index) => projects[(index + rotation) % projects.length])

  return (
    <section className="about-projects" id="projects">
      <div className="container about-projects-grid">
        <div className="projects-column">
          <div className="projects-head">
            <h2 className="projects-title">نمونه پروژه‌ها</h2>
            <div className="projects-nav">
              <button
                type="button"
                className="projects-arrow"
                aria-label="پروژه‌های قبلی"
                onClick={() => setRotation((value) => (value + 1) % projects.length)}
              >
                <Icon name="chevronRight" size={20} />
              </button>
              <button
                type="button"
                className="projects-arrow"
                aria-label="پروژه‌های بعدی"
                onClick={() => setRotation((value) => (value - 1 + projects.length) % projects.length)}
              >
                <Icon name="chevronLeft" size={20} />
              </button>
            </div>
          </div>

          <div className="projects-gallery">
            {ordered.map((project, index) => (
              <button
                type="button"
                className="project-thumb"
                key={project.id}
                onClick={() => setLightboxIndex(index)}
                aria-label="نمایش تصویر پروژه"
              >
                <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>

        <div className="about-column">
          <img
            className="about-image"
            src="/images/about-couplers.webp"
            alt="اتصالات و بست‌های داربست فلزی"
            loading="lazy"
            decoding="async"
          />
          <h2 className="about-title">درباره داربست فلزی فرهاد</h2>
          <p className="about-text">{companyIntro}</p>
          <Link to="/about" className="btn btn-outline-orange">
            بیشتر درباره ما
          </Link>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={ordered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelect={setLightboxIndex}
        />
      )}
    </section>
  )
}
