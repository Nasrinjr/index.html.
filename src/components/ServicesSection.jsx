import { ChevronLeftIcon } from './Icons.jsx';
import './ServicesSection.css';

const services = [
  {
    title: 'پروژه‌های عمرانی',
    image: '/images/service-civil.jpg',
    alt: 'پروژه عمرانی با داربست و جرثقیل',
  },
  {
    title: 'اجرای داربست لوله و بست',
    image: '/images/service-pipes.jpg',
    alt: 'نمای نزدیک اتصالات لوله و بست داربست فلزی',
  },
  {
    title: 'داربست صنعتی',
    image: '/images/service-industrial.jpg',
    alt: 'سازه داربست صنعتی',
  },
  {
    title: 'داربست نمای ساختمان',
    image: '/images/service-facade.jpg',
    alt: 'داربست فلزی روی نمای ساختمان',
  },
];

export default function ServicesSection() {
  return (
    <section className="services" id="services">
      <div className="container">
        <h2 className="services__title">
          خدمات <span>ما</span>
        </h2>
        <span className="services__underline" aria-hidden="true" />

        <div className="services__grid" id="projects">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-card__media">
                <img src={service.image} alt={service.alt} loading="lazy" />
              </div>
              <h3 className="service-card__title">{service.title}</h3>
            </article>
          ))}
        </div>

        <div className="services__action">
          <a className="btn btn--orange" href="#projects">
            <span>مشاهده همه خدمات</span>
            <ChevronLeftIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
