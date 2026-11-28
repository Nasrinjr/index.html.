import { useEffect } from 'react'
import Icon from './Icon.jsx'

export default function Lightbox({ images, index, onClose, onSelect }) {
  const total = images.length
  const current = images[index]

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onSelect((index + 1) % total)
      if (event.key === 'ArrowRight') onSelect((index - 1 + total) % total)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [index, total, onClose, onSelect])

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="نمایش تصویر پروژه"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="بستن">
        <Icon name="close" size={24} />
      </button>
      <button
        type="button"
        className="lightbox-arrow lightbox-arrow--prev"
        onClick={() => onSelect((index - 1 + total) % total)}
        aria-label="تصویر قبلی"
      >
        <Icon name="chevronRight" size={30} strokeWidth={1.4} />
      </button>
      <figure className="lightbox-figure">
        <img src={current.image} alt={current.alt} />
      </figure>
      <button
        type="button"
        className="lightbox-arrow lightbox-arrow--next"
        onClick={() => onSelect((index + 1) % total)}
        aria-label="تصویر بعدی"
      >
        <Icon name="chevronLeft" size={30} strokeWidth={1.4} />
      </button>
    </div>
  )
}
