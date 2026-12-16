// Image registry. Each photo exists as several WebP widths in src/assets/images/
// named "<base>-<width>.webp". Add a photo by dropping its files there and adding an entry below.
const files = import.meta.glob('../assets/images/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

interface Variant {
  w: number
  url: string
}

function variants(base: string): Variant[] {
  const found: Variant[] = []
  for (const [path, url] of Object.entries(files)) {
    const m = path.match(/\/([^/]+)-(\d+)\.webp$/)
    if (m && m[1] === base) found.push({ w: Number(m[2]), url })
  }
  return found.sort((a, b) => a.w - b.w)
}

export interface SiteImage {
  id: string
  alt: string
  caption: string
  width: number
  height: number
  src: string
  srcSet: string
  full: string
}

function make(
  id: string,
  width: number,
  height: number,
  caption: string,
  alt: string,
): SiteImage {
  const v = variants(id)
  if (v.length === 0) throw new Error(`Missing image files for "${id}"`)
  const mid = v[Math.min(1, v.length - 1)]
  return {
    id,
    alt,
    caption,
    width,
    height,
    src: mid.url,
    srcSet: v.map((x) => `${x.url} ${x.w}w`).join(', '),
    full: v[v.length - 1].url,
  }
}

export const IMAGES = {
  aboutRoomDouble: make(
    'about-room-double',
    1448,
    1086,
    'Room with a double bed and yellow walls',
    'Room at Bhima’s Inn with a double bed, white bedding, brown patterned cushions, yellow walls, a mirror and a wall-mounted air conditioner',
  ),
  aboutRoomTwin: make(
    'about-room-twin',
    1448,
    1086,
    'Room with two beds and dark blue covers',
    'Room at Bhima’s Inn with two separate beds, dark blue bed covers, orange cushions, a wood-panel headboard, warm ceiling lights and a ceiling fan',
  ),
  bedsFront: make(
    'room-beds-front',
    1448,
    1086,
    'Room with beds, wood-panel headboards and warm lighting',
    'Room at Bhima’s Inn with beds dressed in navy blankets, orange cushions, a wood-panel headboard, curtains, a ceiling fan and a wall-mounted air conditioner',
  ),
  tvDesk: make(
    'room-tv-desk',
    1448,
    1086,
    'Wall-mounted TV, desk shelf, mirror and wardrobe',
    'Room wall at Bhima’s Inn with a wall-mounted flat-screen TV on a wood panel, a wooden desk shelf, a framed mirror and a wardrobe',
  ),
  bedsAngle: make(
    'room-beds-angle',
    1448,
    1086,
    'Another view of the room with curtains, air conditioner and ceiling fan',
    'Angled view of a Bhima’s Inn room showing two beds with navy blankets and folded towels, gold curtains, an air conditioner and a ceiling fan',
  ),
  towels: make(
    'amenity-towels',
    1280,
    960,
    'Folded towels with soap',
    'Two folded white towels, each with two small soap boxes on top, on a wooden surface',
  ),
  toiletries: make(
    'amenity-toiletries',
    1600,
    1200,
    'Toiletries tray with razors, shampoo sachets and cotton buds',
    'White tray holding two disposable razors, hair oil and shampoo sachets and a pack of cotton buds, beside a small plant and a tissue holder',
  ),
  dental: make(
    'amenity-dental-soap',
    1200,
    1600,
    'Toothbrushes, toothpaste and soap',
    'White tray with two toothbrushes, two small toothpaste tubes and two soap boxes, beside a small plant and a tissue holder',
  ),
  hairDryer: make(
    'amenity-hair-dryer',
    1600,
    1200,
    'Hair dryer on a tray',
    'Blue hair dryer with its box on a white tray, beside a small plant and a tissue holder',
  ),
  teaFlask: make(
    'amenity-tea-flask',
    1200,
    1600,
    'Tea in cups with a flask on a serving tray',
    'Two cups of tea with saucers and a flask on a white serving tray, beside a small plant and a tissue holder',
  ),
  bathroomTap: make(
    'bathroom-tap',
    960,
    1280,
    'Hot water and cold water available 24x7',
    'Wall-mounted bathroom tap with red and blue markers for hot and cold water above a dark granite counter',
  ),
  bathroom: make(
    'bathroom-hot-cold',
    1254,
    1254,
    'En-suite bathroom',
    'En-suite bathroom at Bhima’s Inn with a wall-mounted toilet, rain shower, wall-mounted hot and cold mixer tap, wash basin and mirror',
  ),
  staircase: make(
    'property-staircase',
    960,
    1280,
    'Granite staircase with stainless-steel railings',
    'Staircase at Bhima’s Inn with dark granite steps, a stainless-steel handrail and cream walls',
  ),
  wifi: make(
    'facility-wifi',
    1200,
    1600,
    'Wi-Fi 6 access point',
    'White Grandstream Wi-Fi 6 wireless access point mounted on a wall with blue status lights',
  ),
  solar: make(
    'facility-solar',
    1200,
    1600,
    'Rooftop solar water-heating panels',
    'Rooftop solar water-heating panels with a stainless-steel storage tank at Bhima’s Inn',
  ),
  fireExtinguisher: make(
    'facility-fire-extinguisher',
    1200,
    1600,
    'Wall-mounted fire extinguisher',
    'Red five-kilogram fire extinguisher mounted on a wall at Bhima’s Inn with a service label',
  ),
  lift: make(
    'facility-lift',
    1200,
    1600,
    'Lift with a CCTV camera above the lobby',
    'Lift door with a blue frame in a granite-clad lobby at Bhima’s Inn, a CCTV camera above it and a plant beside it',
  ),
  signage: make(
    'property-signage',
    627,
    1600,
    'House rules displayed at the property',
    'Two signs on a wall at Bhima’s Inn reading No Visitors Allowed and No Alcohol Permitted, above a power socket and a plant',
  ),
  building: make(
    'property-building',
    695,
    458,
    'Bhima’s Inn building on Walstay Road, Chennai',
    'Front of the Bhima’s Inn building in Chennai, a gold-panelled four-storey block with a blue glass centre and the Bhima’s Inn signboard above the entrance',
  ),
  reception: make(
    'property-reception',
    1200,
    1600,
    'Reception desk at Bhima’s Inn',
    'Reception desk at Bhima’s Inn with a wood-panel counter, two staff members at a computer, a ceiling fan and plants',
  ),
  comfortDouble: make(
    'room-comfort-double',
    1448,
    1086,
    'Comfort Double Room with a double bed and window air conditioner',
    'Comfort Double Room at Bhima’s Inn with a double bed in white linen, brown curtains, a window air conditioner, a wall mirror and a bedside table',
  ),
  comfortTv: make(
    'room-comfort-tv',
    1086,
    1448,
    'Comfort Double Room wall-mounted TV, desk and wardrobe',
    'Wall-mounted TV with a glass shelf and set-top box above a wooden desk with a chair, water jug and glasses, next to a wardrobe, on a cream-yellow wall',
  ),
  comfortTwin: make(
    'room-comfort-twin',
    1431,
    1099,
    'Comfort Double Room with twin beds',
    'Twin beds with white linen and red floral cushions, a bedside table with a telephone, a wall mirror and framed pictures',
  ),
  comfortAlt: make(
    'room-comfort-alt',
    1448,
    1086,
    'Another view of the Comfort Double Room',
    'Double bed in white linen with a patterned runner and cushions, brown curtains, a window air conditioner, a wall mirror and a bedside table',
  ),
  roomBathroom: make(
    'room-bathroom',
    1254,
    1254,
    'En-suite bathroom',
    'En-suite bathroom at Bhima’s Inn with a wall-mounted toilet, rain shower, wall-mounted hot and cold mixer tap, wash basin and mirror',
  ),
} as const

// Room photographs shown in the Rooms section, one list per room.
export const DELUXE_PHOTOS: SiteImage[] = [IMAGES.bedsFront, IMAGES.tvDesk, IMAGES.bedsAngle, IMAGES.roomBathroom]
export const COMFORT_PHOTOS: SiteImage[] = [IMAGES.comfortDouble, IMAGES.comfortTv, IMAGES.comfortTwin, IMAGES.comfortAlt, IMAGES.roomBathroom]

// Order used in the gallery: rooms first, then property and facilities, then guest essentials.
export const GALLERY: SiteImage[] = [
  IMAGES.bedsFront,
  IMAGES.tvDesk,
  IMAGES.staircase,
  IMAGES.bedsAngle,
  IMAGES.lift,
  IMAGES.wifi,
  IMAGES.solar,
  IMAGES.towels,
  IMAGES.toiletries,
  IMAGES.fireExtinguisher,
  IMAGES.signage,
  IMAGES.hairDryer,
  IMAGES.bathroom,
  IMAGES.bathroomTap,
  IMAGES.teaFlask,
  IMAGES.dental,
]
