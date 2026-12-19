# Rebirth Tattoo Company website

React 18 + Vite 5 single-page site in a claymorphism style (teal page, gold, charcoal and leather-brown slabs; Fraunces + Figtree fonts, self-hosted).

## Project structure
- `src/data/businessInfo.js` all business facts and hours; `src/data/gallery.js` photos with sizes and alt text
- `src/utils/hours.js`, `src/hooks/useOpenStatus.js` live open/closed status in America/New_York
- `src/components/` Header, Hero, PhotoStrip, About, Services, Gallery, Visit, Footer, Reveal, StatusChip
- `src/styles/global.css` design tokens, clay shadows, animations, reduced-motion rules
- `vite.config.js` adds canonical, og:url, og:image, JSON-LD url/image, sitemap.xml and the robots.txt Sitemap line only when `VITE_SITE_URL` is set
- `public/` favicon.svg (not a logo), og-image.png (1200x630)

## Commands
```
npm install
npm run dev       # local development
npm run build     # production build into dist/
npm run preview   # serve the build locally
```

## Deploy (Vercel or Cloudflare Pages)
Build command `npm run build`, output directory `dist`. No rewrites needed (single page).
Set the environment variable `VITE_SITE_URL` to the final address, for example `https://www.yourdomain.com` (https, no path, no trailing slash), then redeploy.

## Test after deploying
Open the URL on a phone and a desktop; check `/robots.txt` and `/sitemap.xml`; view source for the canonical tag and the JSON-LD url; click the phone, directions and menu links; run Lighthouse.

## Google Search Console and Google Business Profile
Add the URL as a property in Search Console, verify it, and submit `/sitemap.xml`. The verified owner adds the URL in the Google Business Profile editor under the Website field. Google decides whether to accept it; nothing here guarantees approval.

## Verify with the owner before going live
1. You are authorized to publish this as the official website.
2. **Thursday and Friday hours.** The listing showed Thursday 11 am to 8 pm and Friday 11 am to 10 pm only as Christmas Eve and Christmas Day holiday hours. They are used as regular hours here. Confirm or correct them in `src/data/businessInfo.js` and in `index.html` (JSON-LD and noscript block).
3. Services (custom, colour, black and grey, small and matching) are inferred from review topics and photos. Confirm the wording.
4. The shop has the rights to use every photo.
5. No logo was supplied. The round "R" is a typographic badge, not a logo.
6. No website, Facebook, Instagram or WhatsApp was supplied, so none are shown.

## Left out on purpose
Ratings, review text and owner replies; price range; the "women-owned" attribute and any faith or family wording from reviews (the owner decides); staff and owner names (including names on the shop window); holiday-hours labels.

## Photos
Converted to .webp (quality 82), black screenshot bars trimmed. No exact duplicates found. Left out:
- the side-by-side flower tattoo (shows a client's name and date)
- the Jeep/Milwaukee chest tattoo (not suited to a homepage)
- the Christmas photo-booth picture (holiday decor, a person reflected in the glass)
- the window shot with people seated inside

To add one back, put it in `src/assets/` and add an entry to `src/data/gallery.js`.

## QA report
Performed: `npm install`; `npm run build` with and without `VITE_SITE_URL`; open/closed logic run for a Saturday, a Sunday morning, a Sunday after closing, a Monday evening and a summer (daylight time) Wednesday; no horizontal scroll at 1280 px and 390 px; no console errors on load; search for leftover names and placeholder text; visual check of the desktop render.

Not performed: Lighthouse; real phone testing; screen-reader testing; a contrast-measuring tool; deployed-site, HTTPS and redirect checks; Search Console; clicking through the lightbox and mobile menu by hand; a visual check of the mobile render.

## Known limitations
No contact form and no online booking (customers call). Hours are shown in Eastern Time. No production URL yet.
