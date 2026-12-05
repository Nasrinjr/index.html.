(function () {
  const { html, Icon } = window.App;

  function Hero() {
    return html`
      <section className="hero" id="home">
        <div
          className="hero__media"
          role="img"
          aria-label="کارگر ساختمانی با کلاه ایمنی و جلیقه نارنجی در کنار داربست فلزی هنگام غروب"
        ></div>
        <div className="hero__scrim" aria-hidden="true"></div>

        <div className="hero__cut" aria-hidden="true">
          <svg viewBox="0 0 1000 72" preserveAspectRatio="none">
            <path d="M0 16 L340 72 L610 72 L1000 2 L1000 72 L0 72 Z" fill="#f5f2ee" />
            <path
              d="M0 16 L340 72 L610 72 L1000 2"
              fill="none"
              stroke="#c76d49"
              strokeWidth="2.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <button className="hero__nav hero__nav--prev" type="button" aria-label="اسلاید قبلی">
          <${Icon.ChevronRight} />
        </button>
        <button className="hero__nav hero__nav--next" type="button" aria-label="اسلاید بعدی">
          <${Icon.ChevronLeft} />
        </button>

        <div className="bar hero__inner">
          <p className="hero__eyebrow">با تجربه و تخصص، در کنار شما هستیم</p>
          <h1 className="hero__title">
            اجرای مطمئن و اصولی
            <span>داربست فلزی</span>
          </h1>
          <a className="hero__cta" href="#services">مشاهده خدمات ما</a>
        </div>
      </section>
    `;
  }

  window.App.Hero = Hero;
})();
