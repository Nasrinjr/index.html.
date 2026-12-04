import { trustItems } from "../data/site";
import { HandshakeIcon, HardHatIcon, ShieldCheckIcon } from "./Icons";
import "./TrustBar.css";

const icons = {
  safety: ShieldCheckIcon,
  team: HardHatIcon,
  quality: HandshakeIcon,
};

export default function TrustBar() {
  return (
    <section className="trust" aria-label="مزیت‌های ما">
      <ul className="container trust__grid">
        {[...trustItems].reverse().map((item) => {
          const Icon = icons[item.id];
          return (
            <li className="trust__item" key={item.id}>
              <span className="trust__icon">
                <Icon size={30} />
              </span>
              <span className="trust__label">{item.title}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
