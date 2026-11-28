import { Link } from '../router.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import { posts } from '../data/posts.js'

export default function Blog() {
  return (
    <>
      <PageHeader
        kicker="مقالات"
        title="وبلاگ داربست فلزی"
        subtitle="یادداشت‌های فنی و اجرایی درباره داربست لوله و بست"
      />

      <section className="page-body">
        <div className="container">
          <div className="post-list">
            {posts.map((post) => (
              <article className="post-card" key={post.slug}>
                <span className="post-category">{post.category}</span>
                <h2 className="post-card-title">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="post-excerpt">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="post-more">
                  ادامه مطلب
                  <Icon name="arrowLeft" size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
