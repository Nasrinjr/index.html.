import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "../data/site";
import { CloseIcon, LogoMark, MenuIcon, SearchIcon } from "./Icons";
import "./SiteHeader.css";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!searchOpen) return undefined;
    inputRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setSearchOpen(false);
    setQuery("");
    document.getElementById("services")?.scrollIntoView();
  };

  const closeAll = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <div className="header__tools">
          <button
            type="button"
            className="header__icon-btn header__burger"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>

          <button
            type="button"
            className="header__icon-btn"
            aria-label={searchOpen ? "بستن جستجو" : "جستجو"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            {searchOpen ? <CloseIcon size={19} /> : <SearchIcon size={19} />}
          </button>

          <nav className="nav" aria-label="ناوبری اصلی">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={link.active ? "nav__link is-active" : "nav__link"}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {searchOpen && (
          <form className="search" onSubmit={handleSearchSubmit} role="search">
            <label className="sr-only" htmlFor="site-search">
              جستجو در سایت
            </label>
            <input
              id="site-search"
              ref={inputRef}
              className="search__input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="جستجوی خدمات..."
            />
            <button type="submit" className="search__submit" aria-label="جستجو">
              <SearchIcon size={17} />
            </button>
          </form>
        )}

        <a className="brand" href="#home" onClick={closeAll}>
          <span className="brand__mark">
            <LogoMark size={40} />
          </span>
          <span className="brand__text">
            <span className="brand__name">{site.name}</span>
            <span className="brand__tag">{site.tagline}</span>
          </span>
        </a>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="ناوبری موبایل">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={closeAll}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
