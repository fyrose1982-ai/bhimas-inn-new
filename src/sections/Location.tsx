import { Footprints, MapPin, TrainFront } from 'lucide-react'
import { BUSINESS } from '../data/business'
import SectionHeading from '../components/SectionHeading'

export default function Location() {
  return (
    <section id="near-station" className="section" aria-labelledby="near-station-title">
      <div className="container">
        <SectionHeading
          id="near-station-title"
          eyebrow="Location"
          title="Lodge near Chennai Central Railway Station"
          intro="Bhima’s Inn sits on Wall Tax Road in Park Town, so you can reach the station and the metro on foot."
        />

        <div className="location-grid location-grid-single">
          <ul className="location-points">
            <li>
              <Footprints size={22} aria-hidden="true" />
              <div>
                <h3>About 5–10 minutes’ walk to Chennai Central Railway Station</h3>
                <p>Approximate walking time. It varies with traffic and how you carry your luggage.</p>
              </div>
            </li>
            <li>
              <TrainFront size={22} aria-hidden="true" />
              <div>
                <h3>About 5–10 minutes’ walk to Chennai Central Metro Station</h3>
                <p>A handy link to the rest of the city.</p>
              </div>
            </li>
            <li>
              <MapPin size={22} aria-hidden="true" />
              <div>
                <h3>Wall Tax Road, Edapalaiyam, Park Town</h3>
                <p>{BUSINESS.landmark}</p>
              </div>
            </li>
          </ul>

        </div>

        <div className="prose">
          <h3>Why stay near Chennai Central?</h3>
          <p>
            If you are arriving by train or leaving on an early one, a stay in Park Town keeps the
            journey short. Chennai Central Railway Station and the metro station are both a short
            walk away, which suits late arrivals, early departures and travellers with luggage. The
            lodge is in the heart of central Chennai, with local eateries and shops close by.
          </p>
        </div>
      </div>
    </section>
  )
}
