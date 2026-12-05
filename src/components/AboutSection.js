(function () {
  const { html, Icon } = window.App;

  function AboutSection() {
    return html`
      <section className="about" id="about">
        <div className="about__bg" aria-hidden="true"></div>
        <div className="about__inner">
          <div className="about__text">
            <h2 className="about__title">
              درباره <span>داربست فلزی فرهاد</span>
            </h2>
            <div className="about__rule" aria-hidden="true"></div>
            <p className="about__body">
              داربست فلزی فرهاد با سال‌ها تجربه در زمینه اجرای داربست لوله و بست، آماده ارائه
              خدمات حرفه‌ای در پروژه‌های ساختمانی و صنعتی می‌باشد.
            </p>
          </div>

          <a className="about__btn" href="#services">
            <span>اطلاعات بیشتر</span>
            <${Icon.ArrowLeft} />
          </a>
        </div>
      </section>
    `;
  }

  window.App.AboutSection = AboutSection;
})();
