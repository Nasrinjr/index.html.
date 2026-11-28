import { useState } from 'react'
import { Link } from '../router.jsx'
import { companyIntro, projects } from '../data/site.js'
import Lightbox from './Lightbox.jsx'
import Reveal from './Reveal.jsx'

export default function AboutProjects() {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  return (
    <section className="about-projects" id="projects">
      <div className="container about-projects-grid">
        <Reveal className="projects-column">
          <div className="projects-head">
            <h2 className="projects-title">نمونه پروژه‌ها</h2>
          </div>

          <div className="projects-gallery">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 110}>
                <button
                  type="button"
                  className="project-thumb"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`نمایش تصویر پروژه — ${project.alt}`}
                >
                  <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                </button>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal className="about-column" delay={120}>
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
        </Reveal>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={projects}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelect={setLightboxIndex}
        />
      )}
    </section>
  )
}
