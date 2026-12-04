import { useState } from "react";
import { heroSlides } from "../data/site";
import { ArrowLeftIcon, ChevronLeftIcon, ChevronRightIcon } from "./Icons";
import "./Hero.css";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = heroSlides[index];

  const go = (step) => {
    setIndex((current) => (current + step + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="hero" id="home" aria-label="داربست فلزی فرهاد">
      <img className="hero__img" src={slide.src} alt={slide.alt} />

      <div className="hero__shade" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__rule" aria-hidden="true" />
          <p className="hero__kicker">با تجربه و تخصص در کنار شما هستیم</p>
          <h1 className="hero__title">
            اجرای مطمئن و اصولی
            <br />
            <span className="hero__title-accent">داربست فلزی</span>
          </h1>
          <a className="btn btn--orange" href="#services">
            <span>مشاهده خدمات ما</span>
            <ArrowLeftIcon size={18} />
          </a>
        </div>
      </div>

      <button
        type="button"
        className="hero__arrow hero__arrow--prev"
        onClick={() => go(-1)}
        aria-label="تصویر قبلی"
      >
        <ChevronRightIcon size={20} />
      </button>
      <button
        type="button"
        className="hero__arrow hero__arrow--next"
        onClick={() => go(1)}
        aria-label="تصویر بعدی"
      >
        <ChevronLeftIcon size={20} />
      </button>
    </section>
  );
}
