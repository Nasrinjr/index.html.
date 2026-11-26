import { useEffect, useRef, useState } from 'react'
import { Close, Check, ArrowLeft } from './icons.jsx'
import { PROJECT_TYPES } from '../data/content.js'

const EMPTY_FORM = { name: '', phone: '', projectType: '', message: '' }

function toLatinDigits(value) {
  return String(value).replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
}

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 3) errors.name = 'نام را کامل وارد کنید.'
  const phone = toLatinDigits(form.phone).replace(/[\s()-]/g, '')
  if (!/^0?9\d{9}$/.test(phone)) errors.phone = 'شماره موبایل معتبر وارد کنید.'
  if (!form.projectType) errors.projectType = 'نوع پروژه را انتخاب کنید.'
  return errors
}

export default function ConsultationModal({ open, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [formError, setFormError] = useState('')
  const firstFieldRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    setForm(EMPTY_FORM)
    setErrors({})
    setStatus('idle')
    setFormError('')
    document.body.classList.add('is-locked')

    const timer = window.setTimeout(() => {
      firstFieldRef.current?.focus()
    }, 80)

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open, onClose])

  if (!open) return null

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setFormError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setStatus('sending')
    setFormError('')
    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...form,
          phone: toLatinDigits(form.phone).replace(/[\s()-]/g, ''),
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        if (data.errors) setErrors(data.errors)
        setFormError('ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.')
        setStatus('idle')
        return
      }
      setStatus('done')
    } catch {
      setFormError('ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.')
      setStatus('idle')
    }
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="consult-title"
        ref={closeRef}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="بستن فرم">
          <Close size={18} />
        </button>

        {status === 'done' ? (
          <div className="modal__success">
            <span className="modal__success-icon">
              <Check size={24} />
            </span>
            <h3>درخواست شما ثبت شد</h3>
            <p>
              کارشناسان ما درخواست شما را بررسی می‌کنند و برای هماهنگی با شما تماس می‌گیرند.
            </p>
            <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
              بستن
            </button>
          </div>
        ) : (
          <>
            <span className="modal__eyebrow">درخواست مشاوره</span>
            <h2 className="modal__title" id="consult-title">
              بررسی پروژه و برآورد اولیه
            </h2>
            <p className="modal__text">
              اطلاعات پروژه را وارد کنید تا برای بررسی ابعاد کار و هماهنگی با شما تماس بگیریم.
            </p>

            <form className="consult-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="field__label" htmlFor="consult-name">
                  نام و نام خانوادگی
                </label>
                <input
                  id="consult-name"
                  ref={firstFieldRef}
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="مثال: علی رضایی"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field__error">{errors.name}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="consult-phone">
                  شماره تماس
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="۰۹۱۲۰۰۰۰۰۰۰"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <span className="field__error">{errors.phone}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="consult-type">
                  نوع پروژه
                </label>
                <select
                  id="consult-type"
                  value={form.projectType}
                  onChange={update('projectType')}
                  aria-invalid={Boolean(errors.projectType)}
                >
                  <option value="">انتخاب کنید</option>
                  {PROJECT_TYPES.map((type) => (
                    <option value={type} key={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.projectType && <span className="field__error">{errors.projectType}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="consult-message">
                  توضیح پروژه (اختیاری)
                </label>
                <textarea
                  id="consult-message"
                  value={form.message}
                  onChange={update('message')}
                  placeholder="محل پروژه، ارتفاع تقریبی و زمان مورد نظر"
                />
              </div>

              {formError && <div className="form-error">{formError}</div>}

              <button
                type="submit"
                className="btn btn-primary consult-form__submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'در حال ارسال…' : 'ثبت درخواست'}
                <ArrowLeft size={18} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
