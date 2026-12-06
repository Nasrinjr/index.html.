import { HandshakeIcon, HardHatWorkerIcon, ShieldCheckIcon } from './Icons.jsx';
import './TrustIndicators.css';

export default function TrustIndicators() {
  return (
    <section className="trust" aria-label="مزیت‌های ما">
      <div className="trust__inner container">
        <div className="trust__item">
          <HandshakeIcon className="trust__icon trust__icon--wide" />
          <span>تعهد به کیفیت</span>
        </div>
        <span className="trust__sep" aria-hidden="true" />
        <div className="trust__item">
          <HardHatWorkerIcon className="trust__icon" />
          <span>تیم متخصص</span>
        </div>
        <span className="trust__sep" aria-hidden="true" />
        <div className="trust__item">
          <ShieldCheckIcon className="trust__icon" />
          <span>ایمنی در اجرا</span>
        </div>
      </div>
    </section>
  );
}
