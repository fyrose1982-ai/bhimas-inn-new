import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import faqs from '../data/faqs.json'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="section section-tint" aria-labelledby="faq-title">
      <div className="container narrow">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          intro="Your go-to guide for bookings, check-in, amenities and more."
        />
        <ul className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{f.q}</span>
                    <ChevronDown size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen} className="faq-a">
                  <p>{f.a}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
