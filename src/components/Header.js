(function () {
  const { html, Icon } = window.App;

  const links = [
    { label: 'خانه', href: '#home', active: true },
    { label: 'خدمات', href: '#services' },
    { label: 'پروژه‌ها', href: '#services' },
    { label: 'درباره ما', href: '#about' },
    { label: 'وبلاگ', href: '#' },
    { label: 'تماس با ما', href: '#contact' },
  ];

  function LogoMark() {
    return html`
      <svg className="header__logo-mark" viewBox="0 0 52 58" aria-hidden="true">
        <rect x="3" y="4" width="6" height="50" fill="#1b2b38" />
        <rect x="43" y="4" width="6" height="50" fill="#1b2b38" />
        <rect x="3" y="11" width="46" height="5" fill="#1b2b38" />
        <rect x="3" y="34" width="46" height="5" fill="#1b2b38" />
        <path d="M9 16 43 34" stroke="#c76d49" strokeWidth="5" strokeLinecap="round" />
        <path d="M43 16 9 34" stroke="#c76d49" strokeWidth="5" strokeLinecap="round" opacity=".5" />
        <rect x="3" y="47" width="46" height="6" fill="#c76d49" />
      </svg>
    `;
  }

  function Header() {
    return html`
      <header className="header">
        <div className="bar header__inner">
          <a className="header__logo" href="#home" aria-label="داربست فلزی فرهاد - صفحه اصلی">
            <${LogoMark} />
            <span>
              <span className="header__logo-name">داربست فلزی فرهاد</span>
              <span className="header__logo-sub">اجرای حرفه‌ای داربست لوله و بست</span>
            </span>
          </a>

          <div className="header__right">
            <nav className="header__nav" aria-label="منوی اصلی">
              ${links.map(
                (l) => html`
                  <a
                    key=${l.label}
                    href=${l.href}
                    className=${l.active ? 'is-active' : ''}
                    aria-current=${l.active ? 'page' : undefined}
                  >
                    ${l.label}
                  </a>
                `
              )}
            </nav>
            <button className="header__search" type="button" aria-label="جستجو">
              <${Icon.Search} />
            </button>
          </div>
        </div>
      </header>
    `;
  }

  window.App.Header = Header;
})();
