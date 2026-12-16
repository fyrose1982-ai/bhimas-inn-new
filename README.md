# Bhima’s Inn website

A fast, single-page website for Bhima’s Inn, Wall Tax Road, Park Town, Chennai. Built with React, Vite and TypeScript. No paid services, no backend, no API keys.

## 1. Install and run

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

## 2. Build for production

```bash
npm run build      # type-checks, writes robots.txt + sitemap.xml, builds to dist/
npm run preview    # test the production build locally
```

## 3. Deploy to Vercel (free plan is enough)

1. Put this folder in a GitHub repository (or use the Vercel CLI: `npx vercel`).
2. On vercel.com choose **Add New → Project**, import the repository. Vercel detects Vite automatically (build command `npm run build`, output `dist`).
3. Under **Settings → Environment Variables** add `VITE_SITE_URL` with your live address, for example `https://bhimas-inn.vercel.app` (no trailing slash). Redeploy.

`VITE_SITE_URL` feeds the canonical link, social preview tags, structured data, `sitemap.xml` and `robots.txt`. Until you set it, those use the placeholder `https://www.example.com`.

## 4. Custom domain (later)

In Vercel open **Settings → Domains**, add your domain and follow the DNS instructions. Then change `VITE_SITE_URL` to the new domain and redeploy.

## 5. After going live

- Add the website address to your Google Business Profile.
- Submit `https://your-domain/sitemap.xml` in Google Search Console.

## 6. Update business details and links

All details are in `src/data/business.ts`: phone, address, landmark, check-in/out times, Google Maps links and the Google Business Profile link. Directions links are built from the address only; no coordinates are guessed. If you have a newer Google Business Profile link, replace `googleProfileUrl`.

Also update the phone and address in the JSON-LD block in `index.html` if they ever change.

## 7. Add or replace photos

Photos live in `src/assets/images/` as WebP files named `<name>-<width>.webp` (for example `room-beds-front-480.webp`, `-960`, `-1440`). To add one:

1. Export 2–3 widths (480, 960 and 1440 pixels wide) as WebP, for example with the free tool squoosh.app.
2. Save them in `src/assets/images/` using the same naming pattern.
3. Add an entry in `src/data/images.ts` (name, original width and height, caption and a descriptive alt text), and add it to the `GALLERY` list.

Describe only what is visible in the photo. To change the social preview image, replace `public/og-image.jpg` (1200×630).

## 8. Google reviews on the page

Reviews are shown from `src/data/googleReviews.ts`. Copy up to 10 genuine 5-star reviews from your Google reviews page exactly as written (name, "x months ago", text) and set `GOOGLE_RATING_SUMMARY` to your real review count. Until you add them the cards stay hidden and only the "Read all Google Reviews" button shows.

## 8b. FAQ

Edit `src/data/faqs.json`. The same file feeds the on-page accordion and the FAQPage structured data Google reads, so they always match.

## 8c. Google sitemap

`npm run build` writes `public/sitemap.xml` and `public/robots.txt` for the address in `.env` (`VITE_SITE_URL=https://bhimasinn.netlify.app`). After deploying, open Google Search Console, add your site, then Sitemaps and submit `sitemap.xml`.

## 9. Enquiry form and future booking system

The form validates the details, then opens WhatsApp (`wa.me/919840364537`) with the message pre-filled. Nothing is sent until the visitor presses send in WhatsApp, and the site stores nothing. It never claims a booking was made.

To receive enquiries directly later, replace the `window.open(...)` call in `src/sections/Contact.tsx` with a `fetch` POST to your own endpoint (a Vercel serverless function that emails you, or a form service), and show a confirmation only after the endpoint responds successfully.

## Project structure

```
src/
  components/   Header, Footer, Lightbox, Picture, SectionHeading, Wordmark
  sections/     Hero, Rooms, Amenities, Gallery, Location, Reviews, Contact
  data/         business.ts (details), images.ts (photo registry)
  utils/        enquiry.ts (validation + WhatsApp link)
  assets/images/  optimised WebP photos
public/         favicon.svg, og-image.jpg, robots.txt, sitemap.xml (generated)
scripts/        generate-seo.mjs
```

## Notes

- Lighthouse has not been run; test after deploying.
- Facilities (24-hour front desk, elevator, luggage storage, mini-market, housekeeping) come from the owner-supplied list. Confirm them before publishing.
