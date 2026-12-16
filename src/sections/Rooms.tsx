import { useRef, useState } from 'react'
import { ArrowRight, Laptop, Snowflake, Tv, Wifi, Bath, ZoomIn } from 'lucide-react'
import { BUSINESS } from '../data/business'
import { COMFORT_PHOTOS, DELUXE_PHOTOS, type SiteImage } from '../data/images'
import Picture from '../components/Picture'
import Lightbox from '../components/Lightbox'

interface Room {
  id: string
  title: string
  text: string
  photos: SiteImage[]
  positions: string[]
}

const ROOMS: Room[] = [
  {
    id: 'deluxe',
    title: 'Deluxe Family Room',
    text: 'Beds with navy blankets and wood-panel headboards, warm lighting, curtained windows, a ceiling fan and air conditioning. A wall-mounted TV, desk shelf, mirror and wardrobe complete the room.',
    photos: DELUXE_PHOTOS,
    positions: ['50% 55%', '50% 50%', '45% 55%', '50% 60%'],
  },
  {
    id: 'comfort',
    title: 'Comfort Double Room',
    text: 'A bright room with a double bed, brown curtains, a window air conditioner, a wall mirror and a bedside table. A wall-mounted TV with a work desk and a wardrobe sits on the opposite wall.',
    photos: COMFORT_PHOTOS,
    positions: ['50% 60%', '50% 40%', '50% 55%', '50% 60%', '50% 50%'],
  },
]

const FEATURES = [
  { icon: Snowflake, label: 'Air-conditioned rooms' },
  { icon: Tv, label: 'Flat-screen satellite TV' },
  { icon: Wifi, label: 'Free Wi-Fi' },
  { icon: Laptop, label: 'Work desk' },
  { icon: Bath, label: 'En-suite bathroom' },
]

export default function Rooms() {
  const [active, setActive] = useState<{ room: number; index: number } | null>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  const close = () => {
    setActive(null)
    setTimeout(() => lastTrigger.current?.focus(), 0)
  }

  return (
    <section id="rooms" className="section rooms" aria-labelledby="rooms-title">
      <div className="container">
        <header className="rooms-intro">
          <h2 id="rooms-title">Our Bed Rooms</h2>
          <p>
            Comfortable air-conditioned rooms with warm lighting, a flat-screen TV, a work desk and an
            en-suite bathroom. These are real photographs of our rooms. Arrangements can differ from
            room to room, so please call us to confirm what suits your stay.
          </p>
        </header>

        {ROOMS.map((room, r) => (
          <article className={`room-row${r % 2 === 1 ? ' is-flipped' : ''}`} key={room.id} aria-labelledby={`room-${room.id}`}>
            <div className="room-info">
              <h3 id={`room-${room.id}`}>{room.title}</h3>
              <p>{room.text}</p>
              <a className="room-call" href={BUSINESS.phoneHref}>
                Call to check availability <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <ul className={`room-photos rp-${room.photos.length}`}>
              {room.photos.map((img, i) => (
                <li key={img.id}>
                  <button
                    type="button"
                    className="room-photo"
                    onClick={(e) => {
                      lastTrigger.current = e.currentTarget
                      setActive({ room: r, index: i })
                    }}
                    aria-label={`View larger: ${img.caption}`}
                  >
                    <Picture
                      image={img}
                      sizes={i === 0 ? '(min-width: 960px) 40vw, 92vw' : '(min-width: 960px) 20vw, 46vw'}
                      position={room.positions[i]}
                    />
                    <span className="room-zoom" aria-hidden="true">
                      <ZoomIn size={18} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </article>
        ))}

        <ul className="feature-strip" aria-label="Room features">
          {FEATURES.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={18} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
        <p className="note">
          Rates and availability change, so we don’t list them here. Call{' '}
          <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> for current availability.
        </p>
      </div>

      {active ? (
        <Lightbox
          images={ROOMS[active.room].photos}
          index={active.index}
          onClose={close}
          onChange={(index) => setActive({ room: active.room, index })}
        />
      ) : null}
    </section>
  )
}
