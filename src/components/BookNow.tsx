import { CalendarCheck } from 'lucide-react'
import { BUSINESS } from '../data/business'

// Floating Book Now tab: opens WhatsApp with a ready-typed message.
export default function BookNow() {
  const href = `${BUSINESS.whatsappBase}?text=${encodeURIComponent(
    'Hello Bhima’s Inn, I would like to book a room.',
  )}`
  return (
    <a
      className="book-now"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book now: message Bhima’s Inn on WhatsApp"
    >
      <span className="book-now-label">Book Now</span>
      <span className="book-now-dot">
        <CalendarCheck size={20} aria-hidden="true" />
      </span>
    </a>
  )
}
