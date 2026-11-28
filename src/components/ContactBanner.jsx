import { useContact } from '../contact.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function ContactBanner() {
  const { openContact } = useContact()

  return (
    <section className="contact-banner" id="contact">
      <img
        className="banner-image"
        src="/images/contact-banner.webp"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div className="banner-overlay" />

      <div className="container banner-inner">
        <Reveal className="banner-copy">
          <h2 className="banner-title">آماده همکاری در پروژه بعدی شما هستیم</h2>
          <p className="banner-text">برای دریافت مشاوره و برآورد قیمت با ما تماس بگیرید.</p>
          <button type="button" className="btn btn-primary banner-cta" onClick={() => openContact()}>
            <Icon name="phone" size={19} />
            تماس با ما
          </button>
        </Reveal>
      </div>
    </section>
  )
}
