import { advantages } from '../data/site.js'
import Icon from './Icon.jsx'

export default function Advantages() {
  return (
    <section className="advantages" aria-label="مزایای همکاری">
      <div className="container">
        <ul className="advantages-list">
          {advantages.map((item) => (
            <li className="advantage" key={item.title}>
              <Icon name={item.icon} size={27} strokeWidth={1.6} className="advantage-icon" />
              <span className="advantage-title">{item.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
