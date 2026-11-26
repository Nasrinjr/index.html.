import Reveal from '../Reveal.jsx'
import { ArrowLeft } from '../icons.jsx'
import { SERVICES } from '../../data/content.js'

export default function Services({ onConsult }) {
  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">خدمات ما</span>
            <h2 className="section-title">خدمات داربست فلزی فرهاد</h2>
            <p className="section-lead">
              اجرای داربست لوله و بست برای پروژه‌های ساختمانی، تجاری، اداری و صنعتی.
            </p>
          </Reveal>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, index) => {
            const number = String(index + 1).padStart(2, '0')
            return (
              <Reveal as="article" className="service-card" key={service.title} delay={index * 60}>
                <div className="service-card__media">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    width="800"
                    height="500"
                  />
                  <span className="service-card__index">{number}</span>
                </div>
                <div className="service-card__body">
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__text">{service.text}</p>
                  <div className="service-card__more">
                    <span>درخواست مشاوره</span>
                    <button
                      type="button"
                      className="service-card__arrow"
                      onClick={onConsult}
                      aria-label={`درخواست مشاوره برای ${service.title}`}
                    >
                      <ArrowLeft size={18} />
                    </button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
