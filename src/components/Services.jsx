import { useContact } from '../contact.jsx'
import { services } from '../data/site.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function Services() {
  const { openContact } = useContact()

  return (
    <section className="services" id="services">
      <div className="container">
        <Reveal className="section-head">
          <span className="section-kicker">خدمات ما</span>
          <h2 className="section-title">خدمات داربست</h2>
        </Reveal>

        <div className="services-grid">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={(index % 3) * 90}>
              <button
                type="button"
                className="service-card"
                onClick={() => openContact(service.title)}
                aria-label={`${service.title} — درخواست مشاوره`}
              >
                <span className="service-media">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-image"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="service-body">
                  <span className="service-text">
                    <span className="service-title">{service.title}</span>
                    <span className="service-desc">{service.description}</span>
                  </span>
                  <span className="service-arrow">
                    <Icon name="arrowUpLeft" size={18} strokeWidth={2} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
