import LogoMark from './LogoMark.jsx'
import { MapPin } from './icons.jsx'
import { NAV_ITEMS } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__row">
          <a className="brand footer__brand" href="#home" aria-label="داربست فلزی فرهاد">
            <span className="brand__mark">
              <LogoMark size={28} />
            </span>
            <span className="brand__name">داربست فلزی فرهاد</span>
          </a>

          <nav className="footer__nav" aria-label="دسترسی سریع">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <p className="footer__area">
            <MapPin size={15} />
            تهران، کرج، قزوین و شهرهای اطراف
          </p>
        </div>

        <div className="footer__bottom">
          <span>© کلیه حقوق مادی و معنوی محفوظ است.</span>
        </div>
      </div>
    </footer>
  )
}
