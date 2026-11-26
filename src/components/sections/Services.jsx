import { ArrowRight } from '../icons.jsx'
import { SERVICES } from '../../data/content.js'

export default function Services({ onConsult }) {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services__head">
          <span className="services__eyebrow">خدمات ما</span>
          <h2 className="services__title">خدمات داربست</h2>
        </div>

        <div className="services__grid">
          {SERVICES.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-card__media">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  width="800"
                  height="450"
                />
              </div>
              <div className="service-card__body">
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__text">{service.text}</p>
                <button
                  type="button"
                  className="service-card__arrow"
                  onClick={onConsult}
                  aria-label={`درخواست مشاوره برای ${service.title}`}
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
