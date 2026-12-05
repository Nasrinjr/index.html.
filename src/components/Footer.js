(function () {
  const { html } = window.App;

  const links = [
    { label: 'خدمات', href: '#services' },
    { label: 'پروژه‌ها', href: '#services' },
    { label: 'درباره ما', href: '#about' },
    { label: 'وبلاگ', href: '#' },
    { label: 'تماس با ما', href: '#contact' },
  ];

  function Footer() {
    return html`
      <footer className="footer" id="contact">
        <div className="footer__bg" aria-hidden="true"></div>
        <div className="footer__glow" aria-hidden="true"></div>

        <div className="footer__inner">
          <div className="footer__brand">
            <h2 className="footer__title">
              <span>داربست بهتر،</span> ساخت مطمئن‌تر
            </h2>
            <p className="footer__sub">همراه شما در تمامی مراحل اجرا</p>
          </div>

          <nav className="footer__nav" aria-label="منوی فوتر">
            ${links.map(
              (l, i) => html`
                ${i > 0 ? html`<span className="footer__sep" aria-hidden="true"></span>` : null}
                <a key=${l.label} href=${l.href}>${l.label}</a>
              `
            )}
          </nav>
        </div>
      </footer>
    `;
  }

  window.App.Footer = Footer;
})();
