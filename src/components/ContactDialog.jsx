import { useEffect, useRef, useState } from 'react'
import { useContact } from '../contact.jsx'
import { services } from '../data/site.js'
import Icon from './Icon.jsx'

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩'

function normalizeDigits(value) {
  return String(value).replace(/[۰-۹٠-٩]/g, (char) => {
    const persian = PERSIAN_DIGITS.indexOf(char)
    if (persian !== -1) return String(persian)
    return String(ARABIC_DIGITS.indexOf(char))
  })
}

const emptyForm = { name: '', phone: '', service: '', message: '' }

export default function ContactDialog() {
  const { dialog, closeContact } = useContact()
  const { open, service } = dialog
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [formError, setFormError] = useState('')
  const nameRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    setForm({ ...emptyForm, service: service || '' })
    setErrors({})
    setStatus('idle')
    setFormError('')

    const focusTimer = window.setTimeout(() => nameRef.current?.focus(), 40)
    const handleKey = (event) => {
      if (event.key === 'Escape') closeContact()
    }
    window.addEventListener('keydown', handleKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, service, closeContact])

  if (!open) return null

  const update = (field) => (event) => {
    const value = event.target.value
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}
    const phone = normalizeDigits(form.phone).replace(/[\s\-()]/g, '')

    if (form.name.trim().length < 3) nextErrors.name = 'نام و نام خانوادگی را کامل وارد کنید.'
    if (!/^0\d{10}$/.test(phone)) nextErrors.phone = 'شماره تماس معتبر وارد کنید.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setStatus('sending')
    setFormError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, phone }),
      })
      if (!response.ok) throw new Error('request failed')
      setStatus('success')
    } catch (error) {
      setStatus('idle')
      setFormError('ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید.')
    }
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeContact()
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title">
        <button type="button" className="modal-close" onClick={closeContact} aria-label="بستن">
          <Icon name="close" size={22} />
        </button>

        {status === 'success' ? (
          <div className="modal-success">
            <span className="modal-success-icon">
              <Icon name="check" size={30} strokeWidth={2.2} />
            </span>
            <h2 id="contact-dialog-title">درخواست شما ثبت شد</h2>
            <p>کارشناسان ما در اولین فرصت با شما تماس می‌گیرند.</p>
            <button type="button" className="btn btn-primary" onClick={closeContact}>
              بستن
            </button>
          </div>
        ) : (
          <>
            <div className="modal-head">
              <span className="section-kicker">درخواست مشاوره</span>
              <h2 id="contact-dialog-title">تماس با داربست فلزی فرهاد</h2>
              <p>اطلاعات خود را وارد کنید تا برای مشاوره و برآورد قیمت با شما تماس بگیریم.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">نام و نام خانوادگی</label>
                  <input
                    id="contact-name"
                    ref={nameRef}
                    value={form.name}
                    onChange={update('name')}
                    placeholder="نام و نام خانوادگی"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <span className="form-error" id="contact-name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-phone">شماره تماس</label>
                  <input
                    id="contact-phone"
                    value={form.phone}
                    onChange={update('phone')}
                    inputMode="tel"
                    placeholder="شماره تماس خود را وارد کنید"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  />
                  {errors.phone && (
                    <span className="form-error" id="contact-phone-error">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-service">نوع خدمت</label>
                <select id="contact-service" value={form.service} onChange={update('service')}>
                  <option value="">انتخاب کنید</option>
                  {services.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                  <option value="سایر موارد">سایر موارد</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">توضیحات</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="مشخصات پروژه، متراژ و زمان مورد نیاز"
                />
              </div>

              {formError && (
                <p className="form-alert" role="alert">
                  {formError}
                </p>
              )}

              <button type="submit" className="btn btn-primary form-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'در حال ارسال…' : 'ثبت درخواست'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
