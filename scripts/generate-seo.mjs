// Writes public/robots.txt and public/sitemap.xml from VITE_SITE_URL.
// Runs automatically before every build (npm run build).
import { readFileSync, writeFileSync, existsSync } from 'node:fs'

let site = process.env.VITE_SITE_URL
if (!site && existsSync('.env')) {
  const m = readFileSync('.env', 'utf8').match(/^VITE_SITE_URL=(.+)$/m)
  if (m) site = m[1].trim()
}
site = (site || 'https://bhimasinn.netlify.app').replace(/\/+$/, '')

const today = new Date().toISOString().slice(0, 10)
writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
)
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
console.log(`SEO files written for ${site}`)
if (site.includes('example.com')) {
  console.warn('Note: VITE_SITE_URL is still the placeholder. Update it before going live.')
}
