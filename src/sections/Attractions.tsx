import SectionHeading from '../components/SectionHeading'
import { ATTRACTION_CATEGORIES } from '../data/attractions'

// One flat list: just a photograph and the name of each place.
const ATTRACTIONS = ATTRACTION_CATEGORIES.flatMap((cat) => cat.items)

export default function Attractions() {
  return (
    <section id="explore" className="section" aria-labelledby="explore-title">
      <div className="container">
        <SectionHeading
          id="explore-title"
          eyebrow="Explore"
          title="Tourist Attractions Near Bhima’s Inn"
          intro="Discover Chennai's rich heritage, historic landmarks, beautiful temples, cultural attractions and scenic coastal destinations during your stay at Bhima’s Inn."
        />

        <ul className="attr-gallery" aria-label="Tourist attractions near Bhima’s Inn">
          {ATTRACTIONS.filter((a) => a.image).map((item) => (
            <li key={item.slug}>
              <figure>
                <img
                  src={item.image!.src}
                  alt={item.image!.alt}
                  width={item.image!.width ?? 1200}
                  height={item.image!.height ?? 800}
                  style={item.image!.position ? { objectPosition: item.image!.position } : undefined}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{item.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
