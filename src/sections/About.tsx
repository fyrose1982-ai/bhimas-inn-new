import { useEffect, useState } from 'react'
import { Footprints, ConciergeBell, Snowflake } from 'lucide-react'
import { IMAGES } from '../data/images'
import Picture from '../components/Picture'

const POINTS = [
  { icon: Footprints, title: 'Near the station', text: 'Wall Tax Road, Park Town, close to Chennai Central Railway and Metro stations.' },
  { icon: Snowflake, title: 'Comfortable rooms', text: 'Air-conditioned rooms with a TV, work desk and en-suite bathroom.' },
  { icon: ConciergeBell, title: 'Front desk', text: 'Reception staffed round the clock to help with your stay.' },
]

const ROOM_SLIDES = [IMAGES.aboutRoomDouble, IMAGES.aboutRoomTwin]
const SLIDE_MS = 4000

export default function About() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setActive((i) => (i + 1) % ROOM_SLIDES.length), SLIDE_MS)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="about" className="section section-cream" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-photo">
          {/* Both photos stay mounted (preloaded). The second fades in over the first and back out. */}
          {ROOM_SLIDES.map((image, i) => (
            <div
              key={image.id}
              className={`about-slide${i === active ? ' is-active' : ''}${i === 0 ? ' is-base' : ''}`}
              aria-hidden={i !== active}
            >
              <Picture image={image} sizes="(min-width: 960px) 45vw, 100vw" priority />
            </div>
          ))}
        </div>
        <div className="about-copy">
          <p className="eyebrow">About Bhima’s Inn</p>
          <h2 id="about-title">A simple, convenient lodge in central Chennai</h2>
          <p className="lead">
            Bhima’s Inn is a lodge on Wall Tax Road in Park Town, opposite the Railway Parcel Office.
            It is a practical base for travellers who want to be close to Chennai Central, with clean,
            comfortable rooms and straightforward service.
          </p>
          <ul className="about-points">
            {POINTS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="amenity-icon"><Icon size={20} aria-hidden="true" /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
