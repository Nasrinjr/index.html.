import { Link } from '../router.jsx'
import { navLinks, serviceAreas } from '../data/site.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-area">
          <span className="footer-label">
            <Icon name="mapPin" size={17} />
            محدوده خدمات
          </span>
          <p className="footer-area-text">{serviceAreas}</p>
        </div>

        <nav className="footer-nav" aria-label="ناوبری پایین صفحه">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="footer-brand">
          <Logo size={40} showTagline={false} />
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">کلیه حقوق مادی و معنوی محفوظ است.</div>
      </div>
    </footer>
  )
}
