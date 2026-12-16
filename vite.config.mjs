import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

// Fills __SITE_URL__ in index.html and adds FAQPage structured data built from src/data/faqs.json,
// so Google sees the FAQ without running any JavaScript.
function seoPlugin(siteUrl) {
  const faqs = JSON.parse(readFileSync('src/data/faqs.json', 'utf8'))
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  return {
    name: 'bhimas-seo',
    transformIndexHtml(html) {
      return html
        .split('__SITE_URL__')
        .join(siteUrl)
        .replace('</head>', `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'https://bhimasinn.netlify.app').replace(/\/+$/, '')
  return {
    plugins: [react(), seoPlugin(siteUrl)],
    build: { target: 'es2020', sourcemap: false },
  }
})
