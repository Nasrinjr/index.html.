import { useEffect, useState } from 'react'
import { Link, useRouter } from '../router.jsx'
import { useContact } from '../contact.jsx'
import { navLinks } from '../data/site.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

function isActive(link, path) {
  if (link.to === '/') return path === '/'
  if (link.to.startsWith('/blog')) return path.startsWith('/blog')
  if (link.to === '/about') return path === '/about'
  return false
}

export default function Header() {
  const { path } = useRouter()
  const { openContact } = useContact()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [path])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link" aria-label="داربست فلزی فرهاد — صفحه اصلی">
          <Logo />
        </Link>

        <nav className="main-nav" aria-label="ناوبری اصلی">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link${isActive(link, path) ? ' is-active' : ''}`}
              aria-current={isActive(link, path) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button type="button" className="btn btn-primary header-cta" onClick={() => openContact()}>
          <Icon name="phone" size={18} />
          <span>تماس با ما</span>
        </button>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={26} />
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-nav" id="mobile-navigation">
          <div className="container">
            <nav aria-label="ناوبری موبایل">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`mobile-nav-link${isActive(link, path) ? ' is-active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <button type="button" className="btn btn-primary mobile-nav-cta" onClick={() => openContact()}>
              <Icon name="phone" size={18} />
              <span>تماس با ما</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
