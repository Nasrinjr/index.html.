import { Link } from '../router.jsx'
import PageHeader from '../components/PageHeader.jsx'
import NotFound from './NotFound.jsx'
import { posts } from '../data/posts.js'

export default function BlogPost({ slug }) {
  const post = posts.find((item) => item.slug === slug)

  if (!post) return <NotFound />

  return (
    <>
      <PageHeader kicker={post.category} title={post.title} />

      <section className="page-body">
        <div className="container container-narrow">
          <article className="post-article">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>

          <div className="post-footer">
            <Link to="/blog" className="text-link">
              بازگشت به فهرست مقالات
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
