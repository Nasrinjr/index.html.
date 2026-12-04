import { footerLinks } from "../data/site";
import "./SiteFooter.css";

export default function SiteFooter() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__bg" aria-hidden="true" />

      <div className="container footer__inner">
        <nav className="footer__nav" aria-label="ناوبری پایین صفحه">
          {footerLinks.map((link, index) => (
            <span className="footer__item" key={link.label}>
              {index > 0 && (
                <span className="footer__sep" aria-hidden="true">
                  |
                </span>
              )}
              <a href={link.href}>{link.label}</a>
            </span>
          ))}
        </nav>

        <div className="footer__brand">
          <h2 className="footer__title">
            داربست بهتر، <span>ساخت مطمئن‌تر</span>
          </h2>
          <p className="footer__sub">همراه شما در تمامی مراحل اجرا</p>
        </div>
      </div>
    </footer>
  );
}
