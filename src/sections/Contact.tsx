import { useState, type FormEvent } from 'react'
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { BUSINESS } from '../data/business'
import SectionHeading from '../components/SectionHeading'
import {
  EMPTY_ENQUIRY,
  buildWhatsAppUrl,
  todayISO,
  validate,
  type EnquiryErrors,
  type EnquiryValues,
} from '../utils/enquiry'

export default function Contact() {
  const [values, setValues] = useState<EnquiryValues>(EMPTY_ENQUIRY)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [waUrl, setWaUrl] = useState<string | null>(null)
  const today = todayISO()

  const set = (key: keyof EnquiryValues) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    setWaUrl(null)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    const url = buildWhatsAppUrl(values)
    setWaUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const err = (k: keyof EnquiryValues) => (errors[k] ? `e-${k}` : undefined)

  return (
    <section id="contact" className="section section-tint" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Call or message us for a room"
          intro="The quickest way to check availability is to call. You can also send an enquiry through WhatsApp."
        />

        <div className="contact-grid">
          <div className="contact-card">
            <h3>{BUSINESS.name}</h3>
            <address>
              <p>
                <MapPin size={18} aria-hidden="true" />
                <span>{BUSINESS.addressShort}.</span>
              </p>
              <p>
                <Phone size={18} aria-hidden="true" />
                <span>
                  Phone: <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
                </span>
              </p>
              <p>
                <Navigation size={18} aria-hidden="true" />
                <span>Landmark: {BUSINESS.landmark}</span>
              </p>
            </address>

            <div className="btn-row">
              <a className="btn btn-gold" href={BUSINESS.phoneHref}>
                <Phone size={18} aria-hidden="true" />
                Call Now
              </a>
              <a className="btn btn-outline" href={`${BUSINESS.whatsappBase}?text=${encodeURIComponent('Hello Bhima’s Inn, I would like to enquire about a room.')}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
              <a className="btn btn-navy" href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation size={18} aria-hidden="true" />
                Get Directions
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </div>

            <div className="checkin">
              <h3>
                <Clock size={18} aria-hidden="true" /> Check-in and check-out
              </h3>
              <dl>
                <div>
                  <dt>Check-in</dt>
                  <dd>{BUSINESS.checkIn}</dd>
                </div>
                <div>
                  <dt>Check-out</dt>
                  <dd>{BUSINESS.checkOut}</dd>
                </div>
              </dl>
              <p className="note">
                Please contact the property to confirm your room availability, check-in arrangements,
                and applicable policies.
              </p>
            </div>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate aria-labelledby="form-title">
            <h3 id="form-title">Booking enquiry</h3>
            <p className="form-intro">
              Fill this in and we’ll open WhatsApp with your details ready to send. This is an
              enquiry only. Your room is not booked or confirmed until we confirm it with you.
            </p>

            <div className="field">
              <label htmlFor="f-name">Your name</label>
              <input id="f-name" name="name" type="text" autoComplete="name" value={values.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={err('name')} required />
              {errors.name ? <p id="e-name" className="error">{errors.name}</p> : null}
            </div>

            <div className="field">
              <label htmlFor="f-phone">Phone number</label>
              <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 98765 43210" value={values.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby={err('phone')} required />
              {errors.phone ? <p id="e-phone" className="error">{errors.phone}</p> : null}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="f-checkIn">Check-in date</label>
                <input id="f-checkIn" name="checkIn" type="date" min={today} value={values.checkIn} onChange={set('checkIn')} aria-invalid={!!errors.checkIn} aria-describedby={err('checkIn')} required />
                {errors.checkIn ? <p id="e-checkIn" className="error">{errors.checkIn}</p> : null}
              </div>
              <div className="field">
                <label htmlFor="f-checkOut">Check-out date</label>
                <input id="f-checkOut" name="checkOut" type="date" min={values.checkIn || today} value={values.checkOut} onChange={set('checkOut')} aria-invalid={!!errors.checkOut} aria-describedby={err('checkOut')} required />
                {errors.checkOut ? <p id="e-checkOut" className="error">{errors.checkOut}</p> : null}
              </div>
            </div>

            <div className="field">
              <label htmlFor="f-guests">Number of guests</label>
              <input id="f-guests" name="guests" type="number" min={1} max={20} inputMode="numeric" value={values.guests} onChange={set('guests')} aria-invalid={!!errors.guests} aria-describedby={err('guests')} required />
              {errors.guests ? <p id="e-guests" className="error">{errors.guests}</p> : null}
            </div>

            <div className="field">
              <label htmlFor="f-message">
                Message <span className="optional">(optional)</span>
              </label>
              <textarea id="f-message" name="message" rows={3} maxLength={500} value={values.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={err('message')} />
              {errors.message ? <p id="e-message" className="error">{errors.message}</p> : null}
            </div>

            <button type="submit" className="btn btn-gold btn-block">
              <MessageCircle size={18} aria-hidden="true" />
              Send Enquiry on WhatsApp
            </button>

            <div aria-live="polite">
              {waUrl ? (
                <p className="status">
                  WhatsApp should have opened in a new tab with your enquiry ready. Press send there to
                  reach us. If nothing opened,{' '}
                  <a href={waUrl} target="_blank" rel="noopener noreferrer">
                    open WhatsApp here
                  </a>{' '}
                  or call <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>.
                </p>
              ) : null}
            </div>

            <p className="privacy">
              Your details are only placed in the WhatsApp message you choose to send. This website
              does not store them.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
