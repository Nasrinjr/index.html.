import { Logo, SearchIcon } from './Icons.jsx';
import './Header.css';

const links = [
  { label: 'خانه', href: '#home', active: true },
  { label: 'خدمات', href: '#services' },
  { label: 'پروژه‌ها', href: '#projects' },
  { label: 'درباره ما', href: '#about' },
  { label: 'وبلاگ', href: '#blog' },
  { label: 'تماس با ما', href: '#contact' },
];

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <button className="header__search" type="button" aria-label="جستجو">
          <SearchIcon />
        </button>

        <nav className="header__nav" aria-label="ناوبری اصلی">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={link.active ? 'is-active' : undefined}
              aria-current={link.active ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="brand" href="#home">
          <Logo />
          <span className="brand__text">
            <span className="brand__name">داربست فلزی فرهاد</span>
            <span className="brand__tagline">اجرای حرفه‌ای داربست لوله و بست</span>
          </span>
        </a>
      </div>
    </header>
  );
}
