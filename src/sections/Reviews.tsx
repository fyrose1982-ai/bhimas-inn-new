import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react'
import { BUSINESS } from '../data/business'
import { GOOGLE_RATING_SUMMARY, GOOGLE_REVIEWS, type GoogleReview } from '../data/googleReviews'
import SectionHeading from '../components/SectionHeading'

function GoogleG() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
      <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.6-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.9 6.100C6.500 42.6 14.600 48 24 48z" />
    </svg>
  )
}

function Stars() {
  return (
    <span className="g-stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  )
}

function Card({ r }: { r: GoogleReview }) {
  const [more, setMore] = useState(false)
  const long = r.text.length > 110
  return (
    <li className="g-card">
      <div className="g-head">
        <span className="g-avatar" aria-hidden="true">{r.name.trim().charAt(0).toUpperCase()}</span>
        <div>
          <p className="g-name">{r.name}</p>
          <p className="g-when">{r.when}</p>
        </div>
        <GoogleG />
      </div>
      <Stars />
      <p className={`g-text${more ? ' is-open' : ''}`}>{r.text}</p>
      {long ? (
        <button type="button" className="g-more" onClick={() => setMore((v) => !v)} aria-expanded={more}>
          {more ? 'Show less' : 'Read more'}
        </button>
      ) : null}
    </li>
  )
}

export default function Reviews() {
  const track = useRef<HTMLUListElement>(null)
  const reviews = GOOGLE_REVIEWS.slice(0, 10)
  const scroll = (d: number) => {
    const el = track.current
    if (el) el.scrollBy({ left: d * Math.min(340, el.clientWidth * 0.9), behavior: 'smooth' })
  }

  return (
    <section id="reviews" className="section" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHeading
          id="reviews-title"
          eyebrow="Reviews"
          title="What Our Guests Say"
          intro="Genuine 5-star reviews from our guests on Google."
        />

        {reviews.length > 0 ? (
          <div className="g-wrap">
            <div className="g-summary">
              {GOOGLE_RATING_SUMMARY ? (
                <>
                  <p className="g-label">{GOOGLE_RATING_SUMMARY.label}</p>
                  <Stars />
                  <p className="g-count">{GOOGLE_RATING_SUMMARY.rating} out of 5, based on {GOOGLE_RATING_SUMMARY.count} Google reviews</p>
                </>
              ) : (
                <>
                  <Stars />
                  <p className="g-count">5-star Google reviews</p>
                </>
              )}
              <GoogleG />
            </div>
            <div className="g-carousel">
              <button type="button" className="g-arrow" onClick={() => scroll(-1)} aria-label="Previous reviews">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <ul className="g-track" ref={track} tabIndex={0} aria-label="Google reviews. Scroll sideways to read more.">
                {reviews.map((r) => (
                  <Card key={r.name + r.when} r={r} />
                ))}
              </ul>
              <button type="button" className="g-arrow" onClick={() => scroll(1)} aria-label="Next reviews">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}

        <p className="g-cta">
          <a className="btn btn-gold" href={BUSINESS.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={18} aria-hidden="true" />
            Read all Google Reviews
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  )
}
