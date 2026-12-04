import { serviceCards } from "../data/site";
import { ArrowLeftIcon } from "./Icons";
import "./Services.css";

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <h2 className="section-title services__title">
          خدمات <span>ما</span>
        </h2>
        <span className="services__rule" aria-hidden="true" />

        <ul className="services__grid">
          {serviceCards.map((card) => (
            <li key={card.title}>
              <a
                className="card"
                href="#contact"
                aria-label={`درخواست خدمت ${card.title}`}
              >
                <span className="card__media">
                  <img className="card__img" src={card.src} alt={card.alt} loading="lazy" />
                  <span className="card__tint" aria-hidden="true" />
                </span>
                <span className="card__title">{card.title}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="services__actions">
          <a className="btn btn--orange" href="#contact">
            <span>مشاهده همه خدمات</span>
            <ArrowLeftIcon size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
