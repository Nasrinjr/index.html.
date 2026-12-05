(function () {
  const { html } = window.App;

  // geometry measured from the reference (percentages of the card row)
  const cards = [
    {
      title: 'پروژه‌های عمرانی',
      img: 'assets/img/card-civil.jpg',
      alt: 'ساختمان بلند در حال ساخت با داربست و جرثقیل',
      pos: { l: '77%', w: '23%' },
      clip: 'polygon(0 0, 76.6% 0, 100% 100%, 10.7% 100%)',
    },
    {
      title: 'اجرای داربست لوله و بست',
      img: 'assets/img/card-pipe.jpg',
      alt: 'نمای نزدیک از اتصال لوله‌ها و بست‌های فلزی داربست',
      pos: { l: '50.4%', w: '26.8%' },
      clip: 'polygon(16.5% 0, 90.5% 0, 100% 100%, 0 100%)',
    },
    {
      title: 'داربست صنعتی',
      img: 'assets/img/card-industrial.jpg',
      alt: 'سازه بزرگ داربست صنعتی',
      pos: { l: '25.9%', w: '26.1%' },
      clip: 'polygon(18.4% 0, 100% 0, 84.5% 100%, 0 100%)',
    },
    {
      title: 'داربست نمای ساختمان',
      img: 'assets/img/card-facade.jpg',
      alt: 'نمای ساختمان پوشیده شده با داربست فلزی',
      pos: { l: '0%', w: '27.7%' },
      clip: 'polygon(20.1% 0, 100% 0, 85.4% 100%, 0 100%)',
    },
  ];

  function ServicesSection() {
    return html`
      <section className="services" id="services">
        <h2 className="services__head">خدمات <span>ما</span></h2>
        <div className="services__rule" aria-hidden="true"></div>

        <div className="services__row">
          ${cards.map(
            (c) => html`
              <article className="service-card" key=${c.title} style=${{ '--l': c.pos.l, '--w': c.pos.w }}>
                <div className="service-card__media" style=${{ '--clip': c.clip }}>
                  <img src=${c.img} alt=${c.alt} loading="lazy" />
                </div>
                <h3 className="service-card__title">${c.title}</h3>
              </article>
            `
          )}
        </div>

        <a className="services__more" href="#contact">مشاهده همه خدمات</a>
      </section>
    `;
  }

  window.App.ServicesSection = ServicesSection;
})();
