import { useEffect, useState } from 'react'
import { BedDouble, Bath, ChevronLeft, ChevronRight, Phone, Snowflake, TrainFront, Wifi, MapPin, Signpost } from 'lucide-react'
import { BUSINESS } from '../data/business'
import { IMAGES } from '../data/images'
import Picture from '../components/Picture'

const HIGHLIGHTS = [
  { icon: MapPin, text: 'Convenient central Chennai location' },
  { icon: Signpost, text: 'Located on Main Road' },
  { icon: Snowflake, text: 'Air-conditioned rooms' },
  { icon: Wifi, text: 'High-Speed Free Wi-Fi' },
  { icon: Bath, text: 'En-suite bathrooms' },
  { icon: TrainFront, text: 'Easy access to railway and metro' },
]

const SLIDES = [
  { image: IMAGES.building, position: '50% 50%' },
  { image: IMAGES.reception, position: '50% 66%' },
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const go = (d: number) => setIndex((i) => (i + d + SLIDES.length) % SLIDES.length)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6000)
    return () => clearInterval(t)
  }, [index])

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Wall Tax Road · Park Town · Chennai</p>
          <h1 id="hero-title">Your Comfortable Stay in the Heart of Chennai</h1>
          <p className="lead">
            Enjoy a convenient and comfortable stay at Bhima’s Inn, near Chennai Central Railway
            Station.
          </p>

          <ul className="chips" aria-label="Highlights">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon size={16} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>

          <div className="btn-row">
            <a className="btn btn-gold" href="#rooms">
              <BedDouble size={18} aria-hidden="true" />
              Explore Rooms
            </a>
            <a className="btn btn-outline" href={BUSINESS.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              Call Now
            </a>
          </div>
        </div>

        <div className="hero-frame">
          {SLIDES.map(({ image, position }, i) => (
            <div key={image.id} className={`hero-slide${i === index ? ' is-active' : ''}`} aria-hidden={i !== index}>
              <Picture image={image} sizes="(min-width: 960px) 46vw, 100vw" className="hero-img" position={position} priority={i === 0} />
            </div>
          ))}
          <button type="button" className="hero-arrow hero-prev" onClick={() => go(-1)} aria-label="Previous photo">
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <button type="button" className="hero-arrow hero-next" onClick={() => go(1)} aria-label="Next photo">
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
