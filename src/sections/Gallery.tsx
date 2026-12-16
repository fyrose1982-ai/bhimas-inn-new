import { useRef, useState } from 'react'
import { ZoomIn } from 'lucide-react'
import { GALLERY } from '../data/images'
import Picture from '../components/Picture'
import Lightbox from '../components/Lightbox'
import SectionHeading from '../components/SectionHeading'

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  const open = (i: number, el: HTMLElement) => {
    lastTrigger.current = el
    setActive(i)
  }
  const close = () => {
    setActive(null)
    // Return keyboard focus to the photo that opened the viewer.
    setTimeout(() => lastTrigger.current?.focus(), 0)
  }

  return (
    <section id="gallery" className="section" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading
          id="gallery-title"
          eyebrow="Gallery"
          title="Photos of Bhima’s Inn"
          intro="Real photographs taken at the lodge: rooms, property and facilities. Select any photo to view it larger."
        />
        <ul className="gallery-grid">
          {GALLERY.map((img, i) => (
            <li key={img.id} className={`g-${i % 8}`}>
              <button
                type="button"
                className="gallery-item"
                onClick={(e) => open(i, e.currentTarget)}
                aria-label={`View larger: ${img.caption}`}
              >
                <Picture image={img} sizes="(min-width: 960px) 30vw, (min-width: 600px) 40vw, 60vw" />
                <span className="gallery-zoom" aria-hidden="true">
                  <ZoomIn size={20} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {active !== null ? (
        <Lightbox images={GALLERY} index={active} onClose={close} onChange={setActive} />
      ) : null}
    </section>
  )
}
