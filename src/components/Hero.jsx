import { FileText, Phone } from './icons.jsx'

export default function Hero({ onConsult }) {
  return (
    <section id="home" className="hero" aria-label="اجرای تخصصی داربست فلزی">
      <img
        className="hero__photo"
        src="/images/hero.jpg"
        alt="کارگر داربست با تجهیزات ایمنی روی سازه فلزی در نور غروب"
        width="1800"
        height="2512"
        fetchpriority="high"
      />
      <span className="hero__scrim" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="hero__title">اجرای تخصصی داربست فلزی</h1>
          <p className="hero__sub">اجرای داربست لوله و بست برای پروژه‌های ساختمانی و صنعتی</p>
          <div className="hero__actions">
            <a className="btn btn-outline" href="#contact">
              <Phone size={17} className="btn__icon-accent" />
              تماس فوری
            </a>
            <button type="button" className="btn btn-primary" onClick={onConsult}>
              <FileText size={17} />
              درخواست قیمت
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
