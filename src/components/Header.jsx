import { useCallback, useEffect, useState } from 'react'
import LogoMark from './LogoMark.jsx'
import { Phone, Menu, Close } from './icons.jsx'
import { NAV_ITEMS } from '../data/content.js'
import { useMagnetic } from '../hooks/useMagnetic.js'

export default function Header({ onConsult }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const ctaRef = useMagnetic(0.18)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setSolid(window.scrollY > 40)

      const probe = window.innerHeight * 0.35
      let current = 'home'
      let bestTop = -Infinity
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= probe && top > bestTop) {
          bestTop = top
          current = item.id
        }
      }
      setActive(current)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    return () => document.body.classList.remove('is-locked')
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeMenu = useCallback(() => setOpen(false), [])

  const handleConsult = () => {
    setOpen(false)
    onConsult()
  }

  return (
    <header className={`site-header ${solid ? 'is-solid' : ''}`}>
      <div className="container site-header__inner">
        <a className="brand" href="#home" aria-label="داربست فلزی فرهاد — خانه">
          <span className="brand__mark">
            <LogoMark size={30} />
          </span>
          <span className="brand__text">
            <span className="brand__name">داربست فلزی فرهاد</span>
            <span className="brand__tag">TUBE &amp; COUPLER SCAFFOLDING</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="منوی اصلی">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              className={`site-nav__link ${active === item.id ? 'is-active' : ''}`}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            ref={ctaRef}
            type="button"
            className="btn btn-primary btn-sm header-cta"
            onClick={handleConsult}
          >
            <Phone size={17} />
            درخواست مشاوره
          </button>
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
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a className="mobile-nav__link" href={`#${item.id}`} onClick={closeMenu}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn-primary" onClick={handleConsult}>
          <Phone size={18} />
          درخواست مشاوره
        </button>
      </div>
    </header>
  )
}
