import { Phone } from '../icons.jsx'

export default function ContactCta({ onConsult }) {
  return (
    <section id="contact" className="cta">
      <div className="cta__media">
        <img
          src="/images/banner.jpg"
          alt="کارگاه ساختمانی با جرثقیل در نور غروب"
          loading="lazy"
          width="1400"
          height="1995"
        />
      </div>

      <div className="cta__body">
        <div className="cta__inner">
          <h2 className="cta__title">آماده همکاری در پروژه بعدی شما هستیم</h2>
          <p className="cta__text">برای دریافت مشاوره و برآورد قیمت با ما تماس بگیرید.</p>
          <button type="button" className="btn btn-primary" onClick={onConsult}>
            <Phone size={17} />
            تماس با ما
          </button>
        </div>
      </div>
    </section>
  )
}
