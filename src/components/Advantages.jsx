import { advantages } from '../data/site.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function Advantages() {
  return (
    <section className="advantages" aria-label="مزایای همکاری">
      <div className="container">
        <ul className="advantages-list">
          {advantages.map((item, index) => (
            <Reveal as="li" className="advantage" key={item.title} delay={index * 70}>
              <Icon name={item.icon} size={27} strokeWidth={1.6} className="advantage-icon" />
              <span className="advantage-title">{item.title}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
