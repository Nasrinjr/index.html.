import { useEffect, useState } from 'react'
import LogoMark from './LogoMark.jsx'
import { Close, Menu, Phone } from './icons.jsx'
import { NAV_ITEMS } from '../data/content.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const probe = window.innerHeight * 0.35
        let current = 'home'
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.id)
          if (el && el.getBoundingClientRect().top <= probe) current = item.id
        }
        setActive(current)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#home" aria-label="داربست فلزی فرهاد">
          <span className="brand__mark">
            <LogoMark size={32} />
          </span>
          <span className="brand__name">داربست فلزی فرهاد</span>
        </a>

        <nav className="site-nav" aria-label="منوی اصلی">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              className={`site-nav__link ${active === item.id ? 'is-active' : ''}`}
              href={`#${item.id}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-call" href="#contact">
            <Phone size={16} />
            تماس با ما
          </a>
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'بستن منو' : 'باز کردن منو'}
          >
            {open ? <Close size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`mobile-nav ${open ? 'is-open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a key={item.id} className="mobile-nav__link" href={`#${item.id}`} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        <a className="header-call mobile-nav__call" href="#contact" onClick={() => setOpen(false)}>
          <Phone size={16} />
          تماس با ما
        </a>
      </div>
    </header>
  )
}
