import { CalendarCheck } from 'lucide-react'

// Floating Book Now tab: jumps to the booking enquiry form (an enquiry, not a confirmed booking).
export default function BookNow() {
  return (
    <a className="book-now" href="#contact" aria-label="Book now: go to the booking enquiry form">
      <span className="book-now-label">Book Now</span>
      <span className="book-now-dot">
        <CalendarCheck size={20} aria-hidden="true" />
      </span>
    </a>
  )
}
