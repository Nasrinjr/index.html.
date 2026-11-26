import Reveal from '../Reveal.jsx'
import { Phone } from '../icons.jsx'

export default function ContactCta({ onConsult }) {
  return (
    <section id="contact" className="contact-cta">
      <div className="contact-cta__bg" aria-hidden="true" />
      <div className="container">
        <Reveal className="contact-cta__inner">
          <span className="eyebrow">همکاری</span>
          <h2 className="contact-cta__title">آماده همکاری در پروژه بعدی شما هستیم</h2>
          <p className="contact-cta__text">
            برای دریافت مشاوره و بررسی شرایط پروژه با ما تماس بگیرید.
          </p>
          <div className="contact-cta__actions">
            <button type="button" className="btn btn-primary" onClick={onConsult}>
              <Phone size={18} />
              تماس با ما
            </button>
            <span className="contact-cta__note">بررسی پروژه و برآورد اولیه، بدون تعهد.</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
