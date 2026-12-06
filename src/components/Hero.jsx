import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons.jsx';
import './Hero.css';

const positions = ['50% 50%', '18% 50%', '82% 50%'];

export default function Hero() {
  const [slide, setSlide] = useState(0);

  const step = (direction) => {
    setSlide((current) => (current + direction + positions.length) % positions.length);
  };

  return (
    <section className="hero" id="home">
      <div
        className="hero__media"
        style={{ backgroundPosition: positions[slide] }}
        aria-hidden="true"
      />
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content container-narrow">
        <p className="hero__eyebrow">با تجربه و تخصص، در کنار شما هستیم</p>
        <h1 className="hero__title">
          <span className="hero__title-white">اجرای مطمئن و اصولی</span>
          <span className="hero__title-orange">داربست فلزی</span>
        </h1>
        <a className="btn btn--orange hero__btn" href="#services">
          <span>مشاهده خدمات ما</span>
          <ChevronLeftIcon />
        </a>
      </div>

      <button
        className="hero__arrow hero__arrow--right"
        type="button"
        aria-label="اسلاید قبلی"
        onClick={() => step(-1)}
      >
        <ChevronRightIcon />
      </button>
      <button
        className="hero__arrow hero__arrow--left"
        type="button"
        aria-label="اسلاید بعدی"
        onClick={() => step(1)}
      >
        <ChevronLeftIcon />
      </button>

      <div className="hero__wedge" aria-hidden="true" />
      <svg
        className="hero__edge"
        viewBox="0 0 1312 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polyline
          points="0,13 480,69 848,69 1312,0"
          fill="none"
          stroke="var(--orange)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  );
}
