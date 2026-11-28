import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import { useContact } from '../contact.jsx'
import { companyIntro, serviceAreas, services } from '../data/site.js'

const values = [
  { icon: 'shield', title: 'ایمنی در اجرا', text: 'اجرای داربست با توجه به اصول ایمنی کار در ارتفاع.' },
  { icon: 'hardhat', title: 'تیم اجرایی متخصص', text: 'اجرای داربست لوله و بست توسط تیم اجرایی آشنا به این حوزه.' },
  { icon: 'headset', title: 'مشاوره و برآورد قیمت', text: 'بررسی شرایط پروژه و ارائه برآورد قیمت پیش از شروع اجرا.' },
]

export default function About() {
  const { openContact } = useContact()

  return (
    <>
      <PageHeader
        kicker="درباره ما"
        title="داربست فلزی فرهاد"
        subtitle="اجرای تخصصی داربست فلزی لوله و بست برای پروژه‌های ساختمانی و صنعتی"
      />

      <section className="page-body">
        <div className="container about-page">
          <div className="about-page-grid">
            <div>
              <h2>معرفی مجموعه</h2>
              <p>{companyIntro}</p>
              <p>
                خدمات ما شامل اجرای داربست فلزی، داربست نما، داربست صنعتی و داربست زیر سقف است و برای
                پروژه‌های ساختمانی و صنعتی برنامه‌ریزی و اجرا می‌شود.
              </p>

              <h2>محدوده خدمات</h2>
              <p>{serviceAreas}</p>
            </div>

            <img
              className="about-page-image"
              src="/images/about-couplers.webp"
              alt="اتصالات و لوله‌های داربست فلزی"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="values-grid">
            {values.map((item) => (
              <div className="value-card" key={item.title}>
                <Icon name={item.icon} size={26} className="value-icon" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div>
            <h2>خدمات داربست</h2>
            <div className="services-links">
              {services.map((service) => (
                <button
                  type="button"
                  className="service-chip"
                  key={service.id}
                  onClick={() => openContact(service.title)}
                >
                  {service.title}
                </button>
              ))}
            </div>
          </div>

          <div className="cta-panel">
            <div>
              <h2>درخواست مشاوره و برآورد قیمت</h2>
              <p>برای بررسی پروژه خود با ما در تماس باشید.</p>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => openContact()}>
              <Icon name="phone" size={18} />
              تماس با ما
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
