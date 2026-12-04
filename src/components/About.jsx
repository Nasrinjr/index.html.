import { ArrowLeftIcon } from "./Icons";
import "./About.css";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__bg" aria-hidden="true" />
      <div className="container about__inner">
        <h2 className="section-title about__title">
          درباره <span>داربست فلزی</span> فرهاد
        </h2>
        <span className="about__rule" aria-hidden="true" />
        <p className="about__text">
          داربست فلزی فرهاد با سال‌ها تجربه در زمینه اجرای داربست لوله و بست، آماده
          ارائه خدمات حرفه‌ای در پروژه‌های ساختمانی و صنعتی می‌باشد.
        </p>
        <a className="btn btn--outline about__btn" href="#services">
          <span>اطلاعات بیشتر</span>
          <ArrowLeftIcon size={18} />
        </a>
      </div>
    </section>
  );
}
