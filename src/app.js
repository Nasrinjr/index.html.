(function () {
  const html = htm.bind(React.createElement);

  const App = {
    html,
    Icon: {},
  };

  App.Page = function Page() {
    return html`
      <div className="page">
        <${App.TopBar} />
        <${App.Header} />
        <main>
          <${App.Hero} />
          <${App.TrustIndicators} />
          <${App.AboutSection} />
          <${App.ServicesSection} />
        </main>
        <${App.Footer} />
      </div>
    `;
  };

  window.App = App;
})();
