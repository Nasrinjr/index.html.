import {
  PhoneIcon,
  PinIcon,
  PaperPlaneIcon,
  LinkedInIcon,
  InstagramIcon,
  TelegramIcon,
} from "./Icons";
import { site } from "../data/site";
import "./TopBar.css";

const socials = [
  { label: "لینکدین", href: "https://www.linkedin.com/", Icon: LinkedInIcon },
  { label: "اینستاگرام", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { label: "تلگرام", href: "https://telegram.org/", Icon: TelegramIcon },
];

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <a className="topbar__cta" href="#contact">
          <PaperPlaneIcon size={15} />
          <span>درخواست مشاوره</span>
        </a>

        <div className="topbar__meta">
          <a className="topbar__meta-item" href={site.phoneHref}>
            <PhoneIcon size={15} />
            <span dir="ltr">{site.phone}</span>
          </a>
          <span className="topbar__meta-item">
            <PinIcon size={15} />
            <span>{site.address}</span>
          </span>
        </div>

        <ul className="topbar__social">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Icon size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
