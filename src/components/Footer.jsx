import './Footer.css';

const footerLinks = [
  { label: 'خدمات', href: '#services' },
  { label: 'پروژه‌ها', href: '#projects' },
  { label: 'درباره ما', href: '#about' },
  { label: 'وبلاگ', href: '#blog' },
  { label: 'تماس با ما', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <span className="footer__anchor" id="blog" aria-hidden="true" />
      <div className="footer__photo" aria-hidden="true" />
      <div className="footer__overlay" aria-hidden="true" />

      <svg
        className="footer__edge"
        viewBox="0 0 1312 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 0H1312V60L1056 27L896 59L800 39L704 60Z"
          fill="var(--cream)"
        />
        <path
          d="M0 0L704 60L800 39L896 59L1056 27L1312 60"
          fill="none"
          stroke="rgba(255,255,255,.1)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="footer__inner container">
        <div className="footer__headline-wrap">
          <h2 className="footer__headline">
            <span className="footer__accent">داربست بهتر،</span>{' '}
            <span>ساخت مطمئن‌تر</span>
          </h2>
          <p className="footer__subtitle">همراه شما در تمامی مراحل اجرا</p>
        </div>

        <nav className="footer__nav" aria-label="ناوبری پایین صفحه">
          {footerLinks.map((link, index) => (
            <span className="footer__nav-item" key={link.label}>
              {index > 0 && (
                <span className="footer__sep" aria-hidden="true">
                  |
                </span>
              )}
              <a href={link.href}>{link.label}</a>
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
