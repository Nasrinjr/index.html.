import { useContact } from '../contact.jsx'
import { hero } from '../data/site.js'
import Icon from './Icon.jsx'

export default function Hero() {
  const { openContact } = useContact()

  return (
    <section className="hero" aria-label="معرفی شرکت">
      <div className="hero-media">
        <img
          src={hero.image}
          alt="اجرای داربست فلزی لوله و بست توسط تیم اجرایی روی نمای ساختمان"
          className="hero-bg"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-overlay" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            {hero.parts.map((part, index) =>
              index === 1 ? (
                <span className="accent" key={part + index}>
                  {part}
                </span>
              ) : (
                <span key={part + index}>{part}</span>
              ),
            )}
          </h1>
          <p className="hero-subtitle">{hero.subtitle}</p>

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
    </section>
  )
}
