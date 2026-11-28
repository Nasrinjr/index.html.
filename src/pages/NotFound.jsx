import { Link } from '../router.jsx'

export default function NotFound() {
  return (
    <section className="page-body">
      <div className="container not-found">
        <h1>صفحه مورد نظر پیدا نشد</h1>
        <p>آدرسی که وارد کرده‌اید در سایت وجود ندارد.</p>
        <Link to="/" className="btn btn-primary">
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </section>
  )
}
