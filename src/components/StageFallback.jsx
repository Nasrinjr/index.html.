import HeroCopy from './HeroCopy.jsx'

const STILLS = [
  { src: '/images/svc-1.jpg', alt: 'داربست فلزی روی نمای ساختمان' },
  { src: '/images/about-b.jpg', alt: 'نمای نزدیک سازه داربست فلزی' },
  { src: '/images/project-1.jpg', alt: 'اجرای داربست در پروژه ساختمانی' },
]

export default function StageFallback({ onConsult }) {
  return (
    <section id="home" className="stage stage--static">
      <div
        className="stage-fallback"
        style={{ '--fallback-image': "url('/images/hero-fallback.jpg')" }}
      >
        <div className="container stage-fallback__inner">
          <HeroCopy onConsult={onConsult} />
          <div className="stage-fallback__stills" aria-hidden="true">
            {STILLS.map((still) => (
              <img key={still.src} src={still.src} alt={still.alt} loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
