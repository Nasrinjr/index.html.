import { ICONS } from '../icons.jsx'
import { ADVANTAGES } from '../../data/content.js'

export default function Advantages() {
  return (
    <section className="advantages" aria-label="مزیت‌های اجرایی">
      <div className="container">
        <ul className="advantages__grid">
          {ADVANTAGES.map((item) => {
            const Icon = ICONS[item.icon]
            return (
              <li className="advantages__item" key={item.title}>
                <Icon size={22} className="advantages__icon" />
                <span className="advantages__title">{item.title}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
