// Tourist attractions shown in "Tourist Attractions Near Bhima’s Inn".
// Only distances / travel times already stated elsewhere on the site are listed (see `travelTime`).
// No ratings or opening hours are listed on purpose.
//
// PHOTOS: add each photo as /public/assets/attractions/<slug>.webp (about 1200 px wide, WebP),
// then fill in `image` for that attraction (see public/assets/attractions/README.md).
// While `image` is not set, the card shows a neutral placeholder instead of a stock photo.

import { MAP_PHOTOS } from './mapPhotos'

export type CategoryIcon = 'temple' | 'landmark' | 'nature' | 'beach'

export interface AttractionImage {
  src: string // e.g. '/assets/attractions/marina-beach.webp'
  alt: string
  credit?: string // photographer / licence, e.g. 'Photo: Name, CC BY-SA 4.0, Wikimedia Commons'
  width?: number
  height?: number
  position?: string // CSS object-position, to choose which part of the photo stays visible
}

export interface Attraction {
  slug: string
  name: string
  description?: string
  travelTime?: string // only where the site already states one
  distance?: string // only where the site already states one
  mapsQuery: string // used to build the Google Maps destination
  image?: AttractionImage
}

export interface AttractionCategory {
  id: string
  title: string
  icon: CategoryIcon
  items: Attraction[]
}

export function attractionDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`
}

export const ATTRACTION_CATEGORIES: AttractionCategory[] = [
  {
    id: 'temples',
    title: 'Temples & Places of Worship',
    icon: 'temple',
    items: [
      {
        slug: 'kandaswami-temple',
        name: 'Kandaswami Muthukumaraswami Koil',
        description:
          'A traditional Hindu temple in Chennai, dedicated to Lord Murugan and a peaceful stop for devotees and curious visitors alike.',
        mapsQuery: 'Kandaswami Muthukumaraswami Koil, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/kandaswami-temple-photo.webp',
          alt: 'Colourful gopuram of Kandaswami Muthukumaraswami Koil with the Tamil name boards',
          width: 1200,
          height: 1061,
          position: 'center 45%',
        },
      },
      {
        slug: 'kalikambal-temple',
        name: 'Kalikambal Temple',
        description:
          'A historic and well-known temple in George Town, dedicated to Goddess Kalikambal and Lord Kamadeswarar.',
        mapsQuery: 'Kalikambal Temple, George Town, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/kalikambal-temple.webp',
          alt: 'Colourful gopuram and entrance of Kalikambal Temple with a red trident on the tower',
          width: 1086,
          height: 1448,
          position: 'center 28%',
        },
      },
      {
        slug: 'chennakesava-perumal-temple',
        name: 'Chennakesava Perumal Temple',
        description:
          'A traditional Hindu temple on Devaraja Mudali Street, valued for its religious and cultural significance in old Chennai.',
        mapsQuery: 'Chennakesava Perumal Temple, Devaraja Mudali Street, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/chennakesava-perumal-temple.webp',
          alt: 'Temple courtyard of Chennakesava Perumal Temple with a stone mandapam and flag staff',
          width: 1200,
          height: 1239,
          position: 'center 35%',
        },
      },
    ],
  },
  {
    id: 'heritage',
    title: 'Historical Landmarks & Museums',
    icon: 'landmark',
    items: [
      {
        slug: 'fort-st-george',
        name: 'Fort St. George & Fort Museum',
        description:
          'One of Chennai’s important historical landmarks, with colonial-era artefacts, paintings and historical collections.',
        mapsQuery: 'Fort St. George and Fort Museum, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/fort-st-george.webp',
          alt: 'Colonial-era building at Fort St. George, Chennai',
          width: 330,
          height: 264,
          position: 'center',
        },
      },
      {
        slug: 'government-museum-egmore',
        name: 'Government Museum, Egmore',
        description:
          'One of India’s prominent museums, known for its historical collections, archaeological exhibits and bronze gallery.',
        mapsQuery: 'Government Museum, Egmore, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/government-museum-egmore.webp',
          alt: 'Red-brick Museum Theatre building at the Government Museum, Egmore',
          width: 1200,
          height: 900,
          position: 'center',
        },
      },
    ],
  },
  {
    id: 'parks',
    title: 'Parks & Nature',
    icon: 'nature',
    items: [
      {
        slug: 'chetpet-ecopark',
        name: 'Chetpet Ecopark',
        description:
          'A pleasant urban recreation spot with a lake, walking tracks, boating and an aquarium.',
        mapsQuery: 'Chetpet Ecopark, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/chetpet-ecopark.webp',
          alt: 'Aerial view of the lake at Chetpet Ecopark, Chennai',
          width: 584,
          height: 467,
          position: 'center',
        },
      },
    ],
  },
  {
    id: 'beaches',
    title: 'Beaches & Memorials',
    icon: 'beach',
    items: [
      {
        slug: 'marina-beach',
        name: 'Marina Beach',
        description:
          'One of India’s most famous urban beaches, loved for evening walks, sea views and local street food.',
        mapsQuery: 'Marina Beach, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/marina-beach.webp',
          alt: 'Marina Beach and the beach road in Chennai at sunset',
          width: 1024,
          height: 683,
          position: 'center',
        },
      },
      {
        slug: 'mgr-jayalalithaa-memorials',
        name: 'MGR and Jayalalithaa Memorials',
        description:
          'Memorials along the Marina Beach promenade dedicated to two former leaders of Tamil Nadu.',
        mapsQuery: 'MGR and Jayalalithaa Memorial, Marina Beach, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/mgr-jayalalithaa-memorials.webp',
          alt: 'White curved memorial structure with a central pillar on the Marina promenade',
          width: 330,
          height: 221,
          position: 'center',
        },
      },
      {
        slug: 'elliots-beach',
        name: 'Elliot’s Beach',
        mapsQuery: 'Elliot’s Beach, Besant Nagar, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/elliots-beach.webp',
          alt: 'Aerial view of Elliot’s Beach and the Besant Nagar coastline in Chennai',
          width: 495,
          height: 619,
          position: 'center',
        },
      },
      {
        slug: 'boathouse',
        name: 'Boathouse',
        mapsQuery: 'Boat House, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/boathouse.webp',
          alt: 'Boat jetty and pedal boats at the Boathouse lake in Chennai',
          width: 960,
          height: 640,
          position: 'center',
        },
      },
      {
        slug: 'mahabalipuram',
        name: 'Mahabalipuram',
        mapsQuery: 'Shore Temple, Mahabalipuram, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/mahabalipuram.webp',
          alt: 'Shore Temple at Mahabalipuram under a blue sky',
          width: 1200,
          height: 800,
          position: 'center',
        },
      },
    ],
  },
  {
    id: 'landmarks',
    title: 'Nearby Landmarks & Stations',
    icon: 'landmark',
    items: [
      {
        slug: 'madras-high-court',
        name: 'Madras High Court',
        mapsQuery: 'Madras High Court, Chennai, Tamil Nadu, India',
        image: { src: MAP_PHOTOS.highCourt, alt: 'Madras High Court', width: 240, height: 240 },
      },
      {
        slug: 'nehru-stadium',
        name: 'Nehru Stadium',
        mapsQuery: 'Nehru Stadium, Chennai, Tamil Nadu, India',
        image: { src: MAP_PHOTOS.stadium, alt: 'Nehru Stadium', width: 240, height: 240 },
      },
      {
        slug: 'chennai-central',
        name: 'Chennai Central Railway Station',
        travelTime: 'About 5–10 minutes’ walk (approximate)',
        mapsQuery: 'Chennai Central Railway Station, Chennai, Tamil Nadu, India',
        image: { src: MAP_PHOTOS.central, alt: 'Chennai Central Railway Station', width: 240, height: 240 },
      },
      {
        slug: 'egmore-station',
        name: 'Egmore Railway Station',
        travelTime: '10–15 minutes by auto',
        mapsQuery: 'Egmore Railway Station, Chennai, Tamil Nadu, India',
        image: { src: MAP_PHOTOS.egmore, alt: 'Egmore Railway Station', width: 240, height: 240 },
      },
      {
        slug: 't-nagar',
        name: 'T. Nagar',
        mapsQuery: 'T. Nagar, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/t-nagar.webp',
          alt: 'Busy shopping street in T. Nagar, Chennai',
          width: 1200,
          height: 800,
          position: 'center',
        },
      },
      {
        slug: 'sowcarpet',
        name: 'Sowcarpet Wholesale Market (Bridal & Wedding Collections)',
        mapsQuery: 'Sowcarpet, Chennai, Tamil Nadu, India',
        image: {
          src: '/assets/attractions/sowcarpet.webp',
          alt: 'Crowded street at the Sowcarpet wholesale and retail market in Chennai',
          width: 670,
          height: 502,
          position: 'center',
        },
      },
    ],
  },
]
