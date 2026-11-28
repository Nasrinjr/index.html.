export default function PageHeader({ kicker, title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container">
        {kicker && <span className="page-header-kicker">{kicker}</span>}
        <h1 className="page-header-title">{title}</h1>
        {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
      </div>
    </section>
  )
}
