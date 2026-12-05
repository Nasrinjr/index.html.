(function () {
  const { html } = window.App;
  const Icon = window.App.Icon;

  const base = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.7',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    focusable: 'false',
  };

  Icon.Phone = function Phone() {
    return html`
      <svg ...${base}>
        <path
          d="M6.8 3.4c.6-.2 1.2.1 1.4.7l1 2.4c.2.5 0 1-.4 1.3l-1 .8c.6 1.5 1.8 2.7 3.3 3.3l.8-1c.3-.4.8-.6 1.3-.4l2.4 1c.6.2.9.8.7 1.4l-.7 2.1c-.2.6-.8 1-1.4.9C9.3 15.3 4.5 10.5 3.9 5.5c-.1-.6.3-1.2.9-1.4z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    `;
  };

  Icon.Pin = function Pin() {
    return html`
      <svg ...${base}>
        <path d="M12 21.2s6.8-5.7 6.8-11.1a6.8 6.8 0 1 0-13.6 0C5.2 15.5 12 21.2 12 21.2z" />
        <circle cx="12" cy="9.9" r="2.5" />
      </svg>
    `;
  };

  Icon.Send = function Send() {
    return html`
      <svg ...${base}>
        <path d="M21.2 2.8 2.9 10.1l6.4 2.4 2.4 6.4 9.5-16.1z" />
        <path d="M9.3 12.5 21.2 2.8" />
      </svg>
    `;
  };

  Icon.Search = function Search() {
    return html`
      <svg ...${base}>
        <circle cx="10.8" cy="10.8" r="6.6" />
        <path d="m15.7 15.7 4.5 4.5" />
      </svg>
    `;
  };

  Icon.Linkedin = function Linkedin() {
    return html`
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path
          d="M4.9 3.2a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM3 8.9h3.9V21H3zM9.4 8.9h3.7v1.7h.1c.5-1 1.8-2 3.7-2 3.9 0 4.6 2.5 4.6 5.8V21h-3.9v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H9.4z"
        />
      </svg>
    `;
  };

  Icon.Instagram = function Instagram() {
    return html`
      <svg ...${base} strokeWidth="1.8">
        <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    `;
  };

  Icon.Telegram = function Telegram() {
    return html`
      <svg ...${base} strokeWidth="1.8">
        <path d="M20.8 3.6 3.4 10.3l5.8 2.2 2.2 5.8 9.4-14.7z" />
        <path d="M9.2 12.5 20.8 3.6" />
      </svg>
    `;
  };

  Icon.ShieldCheck = function ShieldCheck() {
    return html`
      <svg ...${base} strokeWidth="1.5">
        <path d="M12 3.2 5.2 6v5.4c0 4.2 2.9 7.5 6.8 9.4 3.9-1.9 6.8-5.2 6.8-9.4V6L12 3.2z" />
        <path d="m9 11.9 2.2 2.2 4-4.3" />
      </svg>
    `;
  };

  Icon.HardHat = function HardHat() {
    return html`
      <svg ...${base} strokeWidth="1.5">
        <path d="M3.8 17.6h16.4" />
        <path d="M6.2 17.6v-2.3a5.8 5.8 0 0 1 11.6 0v2.3" />
        <path d="M10.2 5.6V3.9h3.6v1.7" />
        <path d="M9.5 9.4V7.8h5v1.6" />
      </svg>
    `;
  };

  Icon.Handshake = function Handshake() {
    return html`
      <svg ...${base} strokeWidth="1.5">
        <path d="M3 11.5 6.2 8.3a2 2 0 0 1 2.8 0l1.3 1.3" />
        <path d="M21 11.5 17.8 8.3a2 2 0 0 0-2.8 0l-4.6 4.6" />
        <path d="m8.2 12.4 2.4 2.4a1.5 1.5 0 0 0 2.1 0l2.6-2.6" />
        <path d="M2.6 13.6 6 17l2-2" />
        <path d="M21.4 13.6 18 17l-2-2" />
      </svg>
    `;
  };

  Icon.ChevronLeft = function ChevronLeft() {
    return html`
      <svg ...${base} strokeWidth="2">
        <path d="m14.5 5.5-6 6.5 6 6.5" />
      </svg>
    `;
  };

  Icon.ChevronRight = function ChevronRight() {
    return html`
      <svg ...${base} strokeWidth="2">
        <path d="m9.5 5.5 6 6.5-6 6.5" />
      </svg>
    `;
  };

  Icon.ArrowLeft = function ArrowLeft() {
    return html`
      <svg ...${base} strokeWidth="1.9">
        <path d="M19 12H5" />
        <path d="m11 6-6 6 6 6" />
      </svg>
    `;
  };
})();
