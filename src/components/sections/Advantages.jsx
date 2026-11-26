import { ADVANTAGES } from '../../data/content.js'
import { ICONS } from '../icons.jsx'

export default function Advantages() {
  return (
    <section className="advantages" aria-label="مزیت‌های اجرایی">
      <div className="container">
        <ul className="advantages__grid">
          {ADVANTAGES.map((item) => {
            const Icon = ICONS[item.icon]
            return (
              <li className="advantages__item" key={item.title}>
                <span className="advantages__icon" aria-hidden="true">
                  <Icon size={21} />
                </span>
                <span>
                  <span className="advantages__title">{item.title}</span>
                  <span className="advantages__note">{item.note}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
