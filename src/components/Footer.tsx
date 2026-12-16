import { ExternalLink, MapPin, Phone } from 'lucide-react'
import { BUSINESS, NAV_ITEMS } from '../data/business'
import Wordmark from './Wordmark'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Wordmark light />
          <p className="footer-text">
            A lodge on Wall Tax Road in Park Town, close to Chennai Central Railway Station and
            Chennai Central Metro Station.
          </p>
        </div>

        <div>
          <h2 className="footer-title">Visit us</h2>
          <address>
            <p>{BUSINESS.name}</p>
            <p>{BUSINESS.address}</p>
            <p>{BUSINESS.landmark}</p>
            <p>
              <a href={BUSINESS.phoneHref}>
                <Phone size={14} aria-hidden="true" /> {BUSINESS.phoneDisplay}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="footer-title">Quick links</h2>
          <ul className="footer-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer">
                <MapPin size={14} aria-hidden="true" /> Google Maps directions
              </a>
            </li>
            <li>
              <a href={BUSINESS.googleProfileUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} aria-hidden="true" /> Google Business Profile
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {BUSINESS.name}, Chennai. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
