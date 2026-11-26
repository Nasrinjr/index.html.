import Reveal from '../Reveal.jsx'
import { BLOG_POSTS } from '../../data/content.js'

export default function BlogTeaser() {
  return (
    <section id="blog" className="blog">
      <div className="container">
        <div className="blog__head">
          <h2 className="blog__title">مقالات</h2>
          <span className="projects__hint">محتوای تخصصی داربست — به‌زودی</span>
        </div>
        <div className="blog__grid">
          {BLOG_POSTS.map((post, index) => (
            <Reveal as="article" className="blog-card" key={post.title} delay={index * 60}>
              <span className="blog-card__badge">{post.badge}</span>
              <h3 className="blog-card__title">{post.title}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
