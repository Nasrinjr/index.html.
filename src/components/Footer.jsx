import LogoMark from './LogoMark.jsx'
import { ArrowUp, Phone } from './icons.jsx'
import { NAV_ITEMS, SERVICES } from '../data/content.js'

export default function Footer({ onConsult }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a className="brand" href="#home" aria-label="داربست فلزی فرهاد">
              <span className="brand__mark">
                <LogoMark size={28} />
              </span>
              <span className="brand__text">
                <span className="brand__name">داربست فلزی فرهاد</span>
                <span className="brand__tag">TUBE &amp; COUPLER SCAFFOLDING</span>
              </span>
            </a>
            <p className="footer__note">
              اجرای داربست فلزی لوله و بست برای پروژه‌های ساختمانی، تجاری، اداری و صنعتی.
            </p>
          </div>

          <nav aria-label="دسترسی سریع">
            <h3 className="footer__title">دسترسی سریع</h3>
            <ul className="footer__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="footer__title">خدمات</h3>
            <ul className="footer__links">
              {SERVICES.map((service) => (
                <li key={service.title}>
                  <a href="#services">{service.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__title">محدوده خدمات</h3>
            <ul className="footer__areas">
              <li>تهران</li>
              <li>کرج</li>
              <li>قزوین</li>
              <li>شهرهای اطراف</li>
            </ul>
            <p className="footer__contact-note">
              برای دریافت شماره تماس و هماهنگی بازدید، درخواست مشاوره ثبت کنید.
            </p>
            <button type="button" className="btn btn-primary btn-sm" onClick={onConsult}>
              <Phone size={16} />
              درخواست مشاوره
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© ۱۴۰۵ داربست فلزی فرهاد — تمامی حقوق محفوظ است.</span>
          <a className="footer__top-link" href="#home">
            بازگشت به بالا
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
