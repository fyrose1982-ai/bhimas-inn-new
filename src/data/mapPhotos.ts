// Landmark photos used as markers on the illustrated location map (src/assets/map/<name>.webp).
const files = import.meta.glob('../assets/map/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

function url(name: string): string {
  const hit = files[`../assets/map/${name}.webp`]
  if (!hit) throw new Error(`Missing map photo "${name}"`)
  return hit
}

export const MAP_PHOTOS = {
  central: url('chennai-central'),
  stadium: url('nehru-stadium'),
  highCourt: url('madras-high-court'),
  metro: url('chennai-metro'),
  egmore: url('egmore-station'),
  inn: url('bhimas-inn'),
  mudhalvar: url('mudhalvar-thirumana-maligai'),
} as const
