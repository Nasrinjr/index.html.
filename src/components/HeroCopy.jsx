import { ArrowLeft, Building, Phone, Shield } from './icons.jsx'

export default function HeroCopy({ onConsult, out = false }) {
  return (
    <div className={`hero-copy ${out ? 'is-out' : ''}`}>
      <span className="hero-badge">
        <span className="dot" />
        اجرای داربست لوله و بست
      </span>

      <h1 className="hero-title">
        اجرای تخصصی <em>داربست فلزی</em>
      </h1>

      <p className="hero-sub">
        اجرای داربست لوله و بست برای پروژه‌های ساختمانی و صنعتی
      </p>

      <div className="hero-actions">
        <button type="button" className="btn btn-primary" onClick={onConsult}>
          <Phone size={18} />
          درخواست مشاوره
        </button>
        <a className="btn btn-ghost" href="#services">
          مشاهده خدمات
          <ArrowLeft size={18} />
        </a>
      </div>

      <ul className="hero-meta">
        <li>
          <Shield size={17} />
          اجرا و اجاره داربست
        </li>
        <li>
          <Building size={17} />
          تهران، کرج، قزوین و شهرهای اطراف
        </li>
      </ul>
    </div>
  )
}
