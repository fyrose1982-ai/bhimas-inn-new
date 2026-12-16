import { BusFront, Building2, Plus, ShoppingBag, TrainFront } from 'lucide-react'
import type { CSSProperties } from 'react'
import { MAP_PHOTOS } from '../data/mapPhotos'

// Illustrative map based on the owner's hand-drawn sketch (up = top of the drawing).
// Landmarks with supplied photographs use photo markers. Streets without labels are
// decorative connecting streets only. Not to scale.

const INK = '#111111'
const MUTED = '#4a4a4a'
const GOLD = '#e3b865'
const GOLD_DARK = '#7a5a12'
const LOCAL_GREEN = '#1f7a5a'
const ROAD_EDGE = '#d9d2c0'
const BLOCK = '#ebe5d3'
const BLOCK_EDGE = '#d6cdb4'

// Keeps text readable where it sits over blocks or tracks.
const HALO: CSSProperties = { paintOrder: 'stroke', stroke: '#f5f1e8', strokeWidth: 4, strokeLinejoin: 'round' }

interface PhotoProps {
  id: string
  cx: number
  cy: number
  r: number
  src: string
}

// Circular marker: used only for Bhima’s Inn.
function PhotoMarker({ id, cx, cy, r, src }: PhotoProps) {
  return (
    <g filter="url(#mp-shadow)">
      <circle cx={cx} cy={cy} r={r + 3.5} fill="#fff" />
      <clipPath id={`mp-clip-${id}`}>
        <circle cx={cx} cy={cy} r={r} />
      </clipPath>
      <image
        href={src}
        x={cx - r}
        y={cy - r}
        width={2 * r}
        height={2 * r}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#mp-clip-${id})`}
      />
      <circle cx={cx} cy={cy} r={r + 3.5} fill="none" stroke="#c9b98f" strokeWidth="1" />
    </g>
  )
}

// Rounded-square (or rectangular) photo frame used for every landmark except Bhima’s Inn.
interface FrameProps {
  id: string
  cx: number
  cy: number
  w: number
  h?: number
  src: string
  align?: string // which part of the photo stays visible when it is cropped to fit
}

const FRAME = 64 // common side length of the square landmark frames

function FrameMarker({ id, cx, cy, w, h = w, src, align = 'xMidYMid' }: FrameProps) {
  const x = cx - w / 2
  const y = cy - h / 2
  return (
    <g filter="url(#mp-shadow)">
      <rect x={x - 3.5} y={y - 3.5} width={w + 7} height={h + 7} rx={13} fill="#fff" />
      <clipPath id={`mp-clip-${id}`}>
        <rect x={x} y={y} width={w} height={h} rx={9.5} />
      </clipPath>
      <image
        href={src}
        x={x}
        y={y}
        width={w}
        height={h}
        preserveAspectRatio={`${align} slice`}
        clipPath={`url(#mp-clip-${id})`}
      />
      <rect x={x - 3.5} y={y - 3.5} width={w + 7} height={h + 7} rx={13} fill="none" stroke="#c9b98f" strokeWidth="1" />
    </g>
  )
}

const SLEEPER = '#a6a193'
const STEEL = '#454545'

// A railway track that follows any path (curves where lines merge into the main corridor).
function TrackPath({ d }: { d: string }) {
  return (
    <g fill="none" strokeLinecap="butt" strokeLinejoin="round">
      <path d={d} stroke={SLEEPER} strokeWidth="12" strokeDasharray="2.6 5.4" />
      <path d={d} stroke={STEEL} strokeWidth="8" />
      <path d={d} stroke="#e4dfd0" strokeWidth="4.4" />
    </g>
  )
}

function Street({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} fill="#fff" stroke={ROAD_EDGE} strokeWidth="1.5" />
}

function Block({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx="4" fill={BLOCK} stroke={BLOCK_EDGE} strokeWidth="1" />
}

// [x, y, width, height] of building blocks between the streets.
const BLOCKS: [number, number, number, number][] = [
  // top-left, above the main road
  [8, 20, 198, 156], [218, 20, 234, 156],
  // left, below the main road
  [8, 262, 76, 158], [8, 440, 76, 108], [106, 262, 188, 74], [308, 262, 86, 160],
  // interior between Rasappa Chetty St and Wall Tax Road
  [212, 470, 82, 109], [306, 470, 88, 109],
  [212, 597, 82, 131], [306, 597, 88, 135],
  [212, 812, 70, 66],
  [212, 908, 82, 44], [306, 908, 88, 44],
  // beyond, towards Mudhalvar Thirumana Maligai
  [212, 970, 82, 190], [306, 970, 88, 190], [8, 918, 76, 242], [130, 918, 74, 242],
  // right of the railway
  [622, 262, 50, 98], [770, 262, 42, 114], [640, 398, 172, 52],
  [494, 474, 54, 180],
  [494, 681, 190, 55], [494, 790, 190, 62], [698, 681, 114, 171], [560, 474, 124, 180], [712, 616, 100, 38], [698, 988, 114, 172],
  [494, 880, 190, 72], [698, 880, 114, 72],
]

export default function LocationMap() {
  return (
    <svg viewBox="0 0 820 1180" role="img" aria-labelledby="map-title map-desc" className="loc-map">
      <title id="map-title">Illustrative location map of Bhima’s Inn</title>
      <desc id="map-desc">
        Not to scale. Bhima’s Inn is on Wall Tax Road, opposite the Railway Parcel Office Gate.
        Chennai Central Railway Station is beside Wall Tax Road, about 5 to 10 minutes on foot, and
        Chennai Metro is also 5 to 10 minutes on foot. Nehru Stadium is at the far right, below Chennai Metro. Mudhalvar Thirumana Maligai is on Wall Tax Road, about 230 metres or 3 minutes on foot from Bhima’s Inn. Park Town
        Railway Station, with local trains to Tambaram, lies between Chennai Central and Egmore
        Railway Station. Egmore Railway Station is far to the right, about 10 to 15 minutes by auto. Poonamallee High Road runs across the map. Rajiv Gandhi Government General Hospital, a 24x7 government hospital, is nearby, at the top left of the map. Sowcarpet Wholesale Market, with Sowcarpet Bridal and Wedding Collections beneath it, is at the bottom left.
        TNPSC Counselling Hall and Broadway Bus Stand are 10 to 15 minutes by auto, and Madras High
        Court is at the far left.
      </desc>

      <defs>
        <filter id="mp-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="3" floodColor="#000" floodOpacity="0.28" />
        </filter>
      </defs>

      <rect width="820" height="1180" rx="14" fill="#f5f1e8" />

      {/* Building blocks */}
      {BLOCKS.map(([x, y, w, h]) => (
        <Block key={`${x}-${y}`} x={x} y={y} w={w} h={h} />
      ))}

      {/* Unlabelled connecting streets */}
      <Street x={212} y={0} w={12} h={190} />
      <Street x={300} y={252} w={12} h={928} />
      <Street x={206} y={579} w={194} h={12} />
      <Street x={206} y={884} w={194} h={12} />
      <Street x={206} y={958} w={194} h={12} />
      <Street x={494} y={456} w={326} h={12} />
      <Street x={494} y={661} w={326} h={14} />
      <Street x={494} y={859} w={326} h={14} />
      <Street x={494} y={958} w={326} h={14} />
      <Street x={694} y={456} w={12} h={205} />
      <Street x={684} y={661} w={12} h={519} />

      {/* Railway lines (owner's sketch and markings): the Park Town and Egmore line runs straight
          across the top of the map, above the main road. A separate line starts beside Chennai
          Central and runs down the owner's marked route to the bottom edge. */}
      <g>
        <TrackPath d="M820 162 H440" />
        <TrackPath d="M820 182 H440" />
        <TrackPath d="M562 335 C562 400 576 420 606 450 C651 490 678 500 678 540 V1180" />
        <TrackPath d="M580 335 C580 400 594 420 624 450 C669 490 696 500 696 540 V1180" />
      </g>

      {/* Main cross road */}
      <rect x={0} y={190} width={820} height={62} fill="#fff" stroke={ROAD_EDGE} strokeWidth="1.5" />
      <line x1={0} y1={221} x2={820} y2={221} stroke={ROAD_EDGE} strokeWidth="2" strokeDasharray="14 12" />

      <text x={236} y={243} textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.5" fill={MUTED}>
        POONAMALLEE HIGH ROAD
      </text>

      {/* Wall Tax Road */}
      <rect x={400} y={252} width={80} height={928} fill="#fdf3dc" stroke={GOLD} strokeWidth="1.5" />
      <line x1={416} y1={262} x2={416} y2={1180} stroke="#d9b968" strokeWidth="2" strokeDasharray="10 14" />
      <text transform="translate(447 520) rotate(90)" textAnchor="middle" fontSize="13" fontWeight="700" letterSpacing="3" fill={GOLD_DARK}>
        WALL TAX ROAD
      </text>

      {/* Rasappa Chetty Street and the road on the left */}
      <Street x={94} y={430} w={306} h={28} />
      <Street x={94} y={430} w={28} h={750} />
      <text x={255} y={449} textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="1.5" fill={MUTED}>
        RASAPPA CHETTY ST
      </text>

      {/* TNPSC Counselling Hall */}
      <rect x={160} y={392} width={70} height={38} rx="4" fill="#e2d8bd" stroke="#c4b78f" strokeWidth="1.5" />
      <Building2 x={185} y={399} size={20} color="#6b5a2a" strokeWidth={2} aria-hidden="true" />
      <text x={140} y={354} fontSize="14" fontWeight="700" fill={INK} style={HALO}>TNPSC Counselling Hall</text>
      <text x={140} y={371} fontSize="12.5" fill={MUTED} style={HALO}>10–15 min by auto</text>

      {/* Broadway Bus Stand */}
      <rect x={130} y={500} width={74} height={400} rx="4" fill="#e2d8bd" stroke="#bdb08c" strokeWidth="1.5" />
      <circle cx={167} cy={535} r={16} fill="#5b5b5b" stroke="#fff" strokeWidth="2.5" />
      <BusFront x={158} y={526} size={18} color="#fff" strokeWidth={2} aria-hidden="true" />
      <text transform="translate(177 720) rotate(90)" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Broadway Bus Stand</text>
      <text transform="translate(159 720) rotate(90)" textAnchor="middle" fontSize="12.5" fill={MUTED}>10–15 min by auto</text>

      {/* Madras High Court */}
      <rect x={8} y={560} width={76} height={340} rx="4" fill="#e2d8bd" stroke="#bdb08c" strokeWidth="1.5" />
      <FrameMarker id="court" cx={46} cy={618} w={FRAME} src={MAP_PHOTOS.highCourt} />
      <text x={46} y={676} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Madras</text>
      <text x={46} y={693} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>High Court</text>

      {/* Park Town Railway Station: suburban trains, simple marker (no photo supplied) */}
      <g filter="url(#mp-shadow)">
        <rect x={566} y={31} width={48} height={48} rx="12" fill={LOCAL_GREEN} stroke="#fff" strokeWidth="3" />
      </g>
      <TrainFront x={578} y={43} size={24} color="#fff" strokeWidth={2} aria-hidden="true" />
      <text x={590} y={106} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} style={HALO}>Park Town</text>
      <text x={590} y={122} textAnchor="middle" fontSize="13" fill={INK} style={HALO}>Railway Station</text>
      <text x={590} y={139} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={LOCAL_GREEN} style={HALO}>Local Trains to Tambaram</text>

      {/* Egmore Railway Station: farther to the right */}
      <FrameMarker id="egmore" cx={738} cy={52} w={FRAME} src={MAP_PHOTOS.egmore} />
      <text x={738} y={108} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} style={HALO}>Egmore</text>
      <text x={738} y={124} textAnchor="middle" fontSize="13" fill={INK} style={HALO}>Railway Station</text>
      <text x={738} y={140} textAnchor="middle" fontSize="12.5" fill={MUTED} style={HALO}>10–15 min by auto</text>

      {/* Chennai Central Railway Station */}
      <FrameMarker id="central" cx={565} cy={335} w={FRAME} src={MAP_PHOTOS.central} />
      <text x={565} y={398} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} style={HALO}>Chennai Central</text>
      <text x={565} y={414} textAnchor="middle" fontSize="13" fill={INK} style={HALO}>Railway Station</text>
      <text x={565} y={430} textAnchor="middle" fontSize="12.5" fill={MUTED} style={HALO}>5–10 min walk</text>

      {/* Chennai Metro */}
      <FrameMarker id="metro" cx={672} cy={335} w={FRAME} src={MAP_PHOTOS.metro} />
      <text x={672} y={398} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} style={HALO}>Chennai Metro</text>
      <text x={672} y={414} textAnchor="middle" fontSize="12.5" fill={MUTED} style={HALO}>5–10 min walk</text>

      {/* Nehru Stadium: far right, below Chennai Metro, in a rectangular frame */}
      <rect x={712} y={474} width={100} height={130} rx="4" fill="#e1ead3" stroke="#a9bb8c" strokeWidth="1.5" />
      <FrameMarker id="stadium" cx={762} cy={520} w={90} h={62} src={MAP_PHOTOS.stadium} />
      <text x={762} y={578} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Nehru</text>
      <text x={762} y={595} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Stadium</text>

      {/* Railway Parcel Office Gate */}
      <rect x={494} y={746} width={32} height={32} rx="3" fill="#e2d8bd" stroke="#c4b78f" strokeWidth="1.5" />
      <text x={536} y={759} fontSize="13" fontWeight="700" fill={INK} style={HALO}>Railway Parcel</text>
      <text x={536} y={775} fontSize="13" fontWeight="700" fill={INK} style={HALO}>Office Gate</text>

      {/* Bhima's Inn: the highlighted destination, opposite the Parcel Office Gate */}
      <rect x={306} y={745} width={88} height={34} rx="3" fill="#f6e3b6" stroke={GOLD_DARK} strokeWidth="1.5" />
      <circle className="map-halo" cx={350} cy={762} r={68} fill={GOLD} opacity="0.3" />
      <circle cx={350} cy={762} r={58} fill="none" stroke={GOLD} strokeWidth="2.5" strokeDasharray="6 6" />
      <circle cx={350} cy={762} r={49} fill={GOLD} stroke={INK} strokeWidth="3" />
      <PhotoMarker id="inn" cx={350} cy={762} r={40} src={MAP_PHOTOS.inn} />
      <rect x={290} y={824} width={124} height={34} rx="17" fill={INK} />
      <text x={352} y={847} textAnchor="middle" fontSize="17" fontWeight="700" fill={GOLD}>Bhima’s Inn</text>
      <text x={352} y={874} textAnchor="middle" fontSize="12" fill={MUTED} style={HALO}>110, Wall Tax Road</text>

      {/* Mudhalvar Thirumana Maligai: on Wall Tax Road, about 230 m (3 min walk) from Bhima’s Inn,
          on the railway side of the road, beyond the Inn */}
      <rect x={500} y={980} width={178} height={180} rx="4" fill="#e2d8bd" stroke="#bdb08c" strokeWidth="1.5" />
      <FrameMarker id="mudhalvar" cx={589} cy={1030} w={FRAME} src={MAP_PHOTOS.mudhalvar} align="xMinYMid" />
      <text x={589} y={1092} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Mudhalvar Thirumana</text>
      <text x={589} y={1109} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Maligai</text>
      <text x={589} y={1126} textAnchor="middle" fontSize="12.5" fill={MUTED}>3 min walk</text>

      {/* Rajiv Gandhi Government General Hospital: 24x7 government hospital, near the main road */}
      <g filter="url(#mp-shadow)">
        <rect x={311} y={36} width={48} height={48} rx="12" fill="#c0392b" stroke="#fff" strokeWidth="3" />
      </g>
      <Plus x={323} y={48} size={24} color="#fff" strokeWidth={3.5} aria-hidden="true" />
      <text x={335} y={106} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} style={HALO}>Rajiv Gandhi Govt.</text>
      <text x={335} y={122} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} style={HALO}>General Hospital</text>
      <text x={335} y={139} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#c0392b" style={HALO}>24x7 Government Hospital</text>

      {/* Sowcarpet Wholesale Market: bottom left, as in the owner's sketch. Slightly larger than
          the other markers, with a soft warm tint, so visitors notice it. */}
      <rect x={212} y={970} width={82} height={190} rx="4" fill="#f6dcc2" stroke="#dcae80" strokeWidth="1.5" />
      <g filter="url(#mp-shadow)">
        <rect x={221} y={1004} width={64} height={64} rx="15" fill="#b4531a" stroke="#fff" strokeWidth="3.5" />
      </g>
      <ShoppingBag x={237} y={1020} size={32} color="#fff" strokeWidth={2} aria-hidden="true" />
      <text x={253} y={1100} textAnchor="middle" fontSize="15" fontWeight="700" fill="#6b2f08" style={HALO}>Sowcarpet</text>
      <text x={253} y={1118} textAnchor="middle" fontSize="15" fontWeight="700" fill="#6b2f08" style={HALO}>Wholesale Market</text>
      <text x={253} y={1142} textAnchor="middle" fontSize="13" fontWeight="700" fill="#6b2f08" style={HALO}>Sowcarpet Bridal &amp;</text>
      <text x={253} y={1158} textAnchor="middle" fontSize="13" fontWeight="700" fill="#6b2f08" style={HALO}>Wedding Collections</text>
    </svg>
  )
}
