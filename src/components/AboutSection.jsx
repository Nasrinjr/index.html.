import { ChevronLeftIcon } from './Icons.jsx';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="about__bg" aria-hidden="true" />
      <div className="about__inner container">
        <div className="about__content">
          <h2 className="about__title">
            درباره <span>داربست فلزی فرهاد</span>
          </h2>
          <span className="about__underline" aria-hidden="true" />
          <p className="about__text">
            داربست فلزی فرهاد با سال‌ها تجربه در زمینه اجرای داربست لوله و بست،
            آماده ارائه خدمات حرفه‌ای در پروژه‌های ساختمانی و صنعتی می‌باشد.
          </p>
        </div>

        <a className="btn btn--outline about__btn" href="#services">
          <span>اطلاعات بیشتر</span>
          <ChevronLeftIcon />
        </a>
      </div>
    </section>
  );
}
