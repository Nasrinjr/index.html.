import { useState } from 'react'
import { useContact } from '../contact.jsx'
import { heroSlides } from '../data/site.js'
import Icon from './Icon.jsx'

export default function Hero() {
  const { openContact } = useContact()
  const [active, setActive] = useState(0)
  const slide = heroSlides[active]
  const total = heroSlides.length

  const go = (step) => setActive((current) => (current + step + total) % total)

  return (
    <section className="hero" aria-label="معرفی شرکت">
      <div className="hero-media">
        {heroSlides.map((item, index) => (
          <img
            key={item.image}
            src={item.image}
            alt=""
            className="hero-bg"
            style={{ visibility: index === active ? 'visible' : 'hidden' }}
            fetchPriority={index === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
        <div className="hero-overlay" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            {slide.parts.map((part, index) =>
              index === 1 ? (
                <span className="accent" key={part + index}>
                  {part}
                </span>
              ) : (
                <span key={part + index}>{part}</span>
              ),
            )}
          </h1>
          <p className="hero-subtitle">{slide.subtitle}</p>

          <div className="hero-actions">
            <button type="button" className="btn btn-outline" onClick={() => openContact()}>
              تماس فوری
            </button>
            <button type="button" className="btn btn-primary" onClick={() => openContact()}>
              <Icon name="arrowUpLeft" size={19} />
              درخواست قیمت
            </button>
          </div>
        </div>
      </div>

      <button type="button" className="hero-arrow hero-arrow--prev" onClick={() => go(1)} aria-label="اسلاید قبلی">
        <Icon name="chevronRight" size={30} strokeWidth={1.2} />
      </button>
      <button type="button" className="hero-arrow hero-arrow--next" onClick={() => go(-1)} aria-label="اسلاید بعدی">
        <Icon name="chevronLeft" size={30} strokeWidth={1.2} />
      </button>

      <div className="hero-dots">
        {heroSlides.map((item, index) => (
          <button
            key={item.image}
            type="button"
            className={`hero-dot${index === active ? ' is-active' : ''}`}
            aria-label={`اسلاید ${index + 1}`}
            aria-current={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </section>
  )
}
