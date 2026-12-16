import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { SiteImage } from '../data/images'

interface Props {
  images: SiteImage[]
  index: number
  onClose: () => void
  onChange: (next: number) => void
}

export default function Lightbox({ images, index, onClose, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const image = images[index]
  const count = images.length

  const touchX = useRef<number | null>(null)

  const prev = () => onChange((index - 1 + count) % count)
  const next = () => onChange((index + 1) % count)

  // Lock page scroll and move focus into the dialog while open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab' && dialogRef.current) {
        // Keep keyboard focus inside the dialog.
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      ref={dialogRef}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close photo viewer">
        <X size={22} aria-hidden="true" />
      </button>
      <button type="button" className="lb-btn lb-prev" onClick={prev} aria-label="Previous photo">
        <ChevronLeft size={26} aria-hidden="true" />
      </button>
      <figure className="lb-figure">
        <img src={image.full} alt={image.alt} />
        <figcaption>
          {image.caption} <span className="lb-count">({index + 1} of {count})</span>
        </figcaption>
      </figure>
      <button type="button" className="lb-btn lb-next" onClick={next} aria-label="Next photo">
        <ChevronRight size={26} aria-hidden="true" />
      </button>
    </div>
  )
}
