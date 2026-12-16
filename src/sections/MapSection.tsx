import { useEffect, useRef, useState } from 'react'
import { MapPin, Maximize2, Navigation, X } from 'lucide-react'
import LocationMap from '../components/LocationMap'
import { BUSINESS } from '../data/business'
import SectionHeading from '../components/SectionHeading'

export default function MapSection() {
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | undefined>(undefined)

  // The map is drawn only once at a time (it uses fixed element ids), so the small copy
  // is swapped for the large one while the full-screen view is open.
  const openMap = () => {
    setHeight(frame.current?.offsetHeight)
    setOpen(true)
  }

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <section id="location" className="section section-tint" aria-labelledby="location-title">
      <div className="container">
        <SectionHeading
          id="location-title"
          eyebrow="Location"
          title="Find Bhima’s Inn on the Map"
          intro="Wall Tax Road, Park Town, a short walk from Chennai Central Railway Station and Metro."
        />
        <div className="map-card">
          <div ref={frame} className="map-frame" style={open && height ? { minHeight: height } : undefined}>
            {!open ? (
              <button type="button" className="map-open" onClick={openMap} aria-label="Open the location map full screen">
                <LocationMap />
                <span className="map-hint">
                  <Maximize2 size={14} aria-hidden="true" /> Tap to enlarge
                </span>
              </button>
            ) : null}
          </div>
          <p className="map-caption">Illustrative location map – not to scale.</p>
          <div className="btn-row">
            <a className="btn btn-navy" href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation size={18} aria-hidden="true" />
              Get Directions
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
            <a className="btn btn-outline" href={BUSINESS.mapsSearchUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={18} aria-hidden="true" />
              View on Google Maps
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <dialog ref={dialog} className="map-dialog" aria-label="Location map" onClose={() => setOpen(false)}>
          <div className="map-dialog-bar">
            <strong>Bhima’s Inn location map</strong>
            <button type="button" className="map-close" onClick={() => setOpen(false)} aria-label="Close map">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="map-dialog-body">{open ? <LocationMap /> : null}</div>
        </dialog>
      </div>
    </section>
  )
}
