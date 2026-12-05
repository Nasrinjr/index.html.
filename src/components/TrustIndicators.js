(function () {
  const { html, Icon } = window.App;

  const items = [
    { label: 'ایمنی در اجرا', Icon: Icon.ShieldCheck },
    { label: 'تیم متخصص', Icon: Icon.HardHat },
    { label: 'تعهد به کیفیت', Icon: Icon.Handshake },
  ];

  function TrustIndicators() {
    return html`
      <section className="trust" aria-label="مزیت‌های ما">
        <div className="trust__inner">
          ${items.map(
            (it) => html`
              <div className="trust__item" key=${it.label}>
                <span className="trust__icon"><${it.Icon} /></span>
                <span className="trust__label">${it.label}</span>
              </div>
            `
          )}
        </div>
      </section>
    `;
  }

  window.App.TrustIndicators = TrustIndicators;
})();
