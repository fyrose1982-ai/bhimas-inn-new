import {
  ArrowUpDown,
  Bath,
  ConciergeBell,
  Laptop,
  Luggage,
  Snowflake,
  Sparkles,
  Store,
  Tv,
  Wifi,
  type LucideIcon,
} from 'lucide-react'
import { IMAGES, type SiteImage } from '../data/images'
import Picture from '../components/Picture'
import SectionHeading from '../components/SectionHeading'

interface Amenity {
  icon: LucideIcon
  title: string
  text: string
}

const AMENITIES: Amenity[] = [
  { icon: Snowflake, title: 'Air-conditioned rooms', text: 'Rooms with air conditioning.' },
  { icon: Wifi, title: 'Free Wi-Fi', text: 'Wireless internet at no extra charge.' },
  { icon: Tv, title: 'Satellite TV', text: 'Flat-screen TV with satellite channels.' },
  { icon: Laptop, title: 'Work desk', text: 'A desk in the room for work or writing.' },
  { icon: Bath, title: 'En-suite bathroom', text: 'Private bathroom attached to the room.' },
  { icon: ConciergeBell, title: '24-hour front desk', text: 'Reception staffed round the clock.' },
  { icon: Sparkles, title: 'Daily housekeeping', text: 'Rooms are cleaned every day.' },
  { icon: ArrowUpDown, title: 'Elevator access', text: 'Lift access to the floors.' },
  { icon: Luggage, title: 'Luggage storage', text: 'Handy if you arrive early or leave late.' },
  { icon: Store, title: 'Mini-market on site', text: 'Pick up small essentials without going far.' },
]

interface Facility {
  image: SiteImage
  title: string
  text: string
  position?: string
}

// Each card describes only what its photograph shows.
const FACILITIES: Facility[] = [
  { image: IMAGES.lift, title: 'Lift & CCTV', text: 'Lift access to the floors, with a CCTV camera covering the lift lobby.', position: '50% 40%' },
  { image: IMAGES.wifi, title: 'Free Wi-Fi', text: 'Wifi is accessible in all rooms', position: '50% 55%' },
  { image: IMAGES.fireExtinguisher, title: 'Fire safety', text: 'Wall-mounted fire extinguisher with a service label.', position: '50% 45%' },
  { image: IMAGES.solar, title: 'Solar water heating', text: 'Hot Water and Cold Water showering available 24x7', position: '50% 55%' },
  { image: IMAGES.staircase, title: 'Staircase', text: 'Granite steps with stainless-steel railings.', position: '50% 60%' },
]

const ESSENTIALS: { image: SiteImage; label: string }[] = [
  { image: IMAGES.towels, label: 'Towels and soap' },
  { image: IMAGES.toiletries, label: 'Toiletries tray' },
  { image: IMAGES.hairDryer, label: 'Hair dryer' },
]

export default function Amenities() {
  return (
    <section id="amenities" className="section section-cream" aria-labelledby="amenities-title">
      <div className="container">
        <SectionHeading
          id="amenities-title"
          eyebrow="Amenities and services"
          title="What you can expect"
          intro="Facilities listed below come from the property’s own information. If a particular facility matters to you, please confirm it when you call."
        />

        <ul className="amenity-grid">
          {AMENITIES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="amenity">
              <span className="amenity-icon">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="subheading">Around the property</h3>
        <ul className="facility-grid">
          {FACILITIES.map((f) => (
            <li key={f.title} className="facility">
              <div className="facility-media">
                <Picture
                  image={f.image}
                  position={f.position}
                  sizes="(min-width: 960px) 30vw, (min-width: 600px) 45vw, 90vw"
                />
              </div>
              <div className="facility-text">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </li>
          ))}
          <li className="facility facility-rules">
            <div className="facility-media">
              <Picture image={IMAGES.signage} position="50% 50%" sizes="(min-width: 960px) 30vw, (min-width: 600px) 45vw, 90vw" />
            </div>
          </li>
        </ul>

        <h3 className="subheading">Guest essentials, as photographed at the property</h3>
        <ul className="essentials">
          {ESSENTIALS.map(({ image, label }) => (
            <li key={label}>
              <figure>
                <Picture image={image} sizes="(min-width: 960px) 22vw, (min-width: 600px) 45vw, 90vw" />
                <figcaption>{label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="note">Items shown can vary by room and over time. Ask us when you call.</p>
      </div>
    </section>
  )
}
