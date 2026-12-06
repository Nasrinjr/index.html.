import {
  InstagramIcon,
  LinkedInIcon,
  PhoneIcon,
  PinIcon,
  SendIcon,
  TelegramIcon,
} from './Icons.jsx';
import './TopBar.css';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar__inner">
        <a className="topbar__cta" href="#contact">
          <span>درخواست مشاوره</span>
          <SendIcon />
        </a>

        <div className="topbar__info">
          <a className="topbar__info-item" href="tel:02112345678" dir="ltr">
            <PhoneIcon />
            <span>021-12345678</span>
          </a>
          <span className="topbar__info-item">
            <PinIcon />
            <span>تهران، خیابان اصلی</span>
          </span>
        </div>

        <div className="topbar__social">
          <a href="#home" aria-label="لینکدین">
            <LinkedInIcon />
          </a>
          <a href="#home" aria-label="اینستاگرام">
            <InstagramIcon />
          </a>
          <a href="#home" aria-label="تلگرام">
            <TelegramIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
