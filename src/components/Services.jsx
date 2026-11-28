import { useContact } from '../contact.jsx'
import { services } from '../data/site.js'
import Icon from './Icon.jsx'

export default function Services() {
  const { openContact } = useContact()

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">خدمات ما</span>
          <h2 className="section-title">خدمات داربست</h2>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <button
              type="button"
              className="service-card"
              key={service.id}
              onClick={() => openContact(service.title)}
              aria-label={`${service.title} — درخواست مشاوره`}
            >
              <img
                src={service.image}
                alt={service.title}
                className="service-image"
                loading="lazy"
                decoding="async"
              />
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
          ))}
        </div>
      </div>
    </section>
  )
}
