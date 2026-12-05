(function () {
  const { html, Icon } = window.App;

  const socials = [
    { name: 'لینکدین', href: '#', Icon: Icon.Linkedin },
    { name: 'اینستاگرام', href: '#', Icon: Icon.Instagram },
    { name: 'تلگرام', href: '#', Icon: Icon.Telegram },
  ];

  function TopBar() {
    return html`
      <div className="topbar">
        <div className="bar topbar__inner">
          <ul className="topbar__social">
            ${socials.map(
              (s) => html`
                <li key=${s.name}>
                  <a href=${s.href} aria-label=${s.name}><${s.Icon} /></a>
                </li>
              `
            )}
          </ul>

          <div className="topbar__contact">
            <a className="topbar__item" href="tel:02112345678">
              <${Icon.Phone} />
              <span>021-12345678</span>
            </a>
            <span className="topbar__item">
              <${Icon.Pin} />
              <span>تهران، خیابان اصلی</span>
            </span>
          </div>

          <a className="topbar__cta" href="#contact">
            <${Icon.Send} />
            <span>درخواست مشاوره</span>
          </a>
        </div>
      </div>
    `;
  }

  window.App.TopBar = TopBar;
})();
