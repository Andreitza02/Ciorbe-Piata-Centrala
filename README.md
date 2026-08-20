# Ciorbe Piața Centrală

A responsive restaurant website for **Ciorbe Piața Centrală**, Galați, built with Next.js, TypeScript, Tailwind CSS, Leaflet and Lucide.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

For a production check:

```bash
npm run typecheck
npm run build
npm start
```

## Data policy

The site keeps business information in `data/restaurant.ts` and presentation menu content in `data/menu.ts`.

- **Verified data currently shown:** business name, brasserie category, Strada Movilei / Galați, Romania, supplied coordinates, exact supplied Google Maps location URL, phone number, and opening hours.
- **Not shown until verified:** social accounts, live rating, live review count, individual reviews, and actual menu items.
- **Development demo data:** every example menu item, price, review, and stock food image is labeled in the UI and comments. Do not treat it as restaurant information. Replace it before publishing.

## Update content

| What | File | Notes |
| --- | --- | --- |
| Location, phone, social links, hours | `data/restaurant.ts` | Add only verified information. Phone and hours automatically appear in the appropriate sections once configured. |
| Menu and featured dishes | `data/menu.ts` | This is the only menu content file. Replace demo content and set up actual image URLs. |
| Gallery | `data/menu.ts` | `galleryImages` uses clearly labelled stock presentation imagery. |
| Google integrations | `.env.local` | Start by copying `.env.example`. Never commit credentials. |

## Maps

The map centers exactly on **45.4391567, 28.0480912** and the primary map link uses the supplied Google Maps location exactly.

Without a key, the interactive map uses Leaflet with OpenStreetMap tiles. To use Google Maps JavaScript instead, add:

```dotenv
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_browser_restricted_key
```

Enable **Maps JavaScript API** in the Google Cloud project and restrict this browser key to the site’s domains (and localhost during development). The map only uses this public key in the browser; it is never hardcoded.

## Live Google reviews

The review component intentionally shows no made-up reviews in production. Development mode displays a visually labeled mock state when the API is unconfigured.

To fetch real data, enable **Places API (New)**, then set these server-only variables in `.env.local`:

```dotenv
GOOGLE_PLACES_API_KEY=your_server_key
GOOGLE_PLACES_RESOURCE_NAME=places/ChIJ...
```

`GOOGLE_PLACES_RESOURCE_NAME` must be a valid Places API resource name acquired through Google’s Place Details / Text Search APIs. The supplied Maps feature identifier (`0x40b6df42973e4543:0x7813367fc48b1325`) is retained as location identity, but is not assumed to be a Places API resource name. Restrict the server key appropriately and do not expose it as `NEXT_PUBLIC_*`.

## Voiceflow chat

The Voiceflow production chat widget is loaded globally from `app/layout.tsx` after the page becomes interactive. It uses the supplied project ID `6a872f9a6673454f49d409ed`; publish the production version in Voiceflow for the assistant to appear.

## Architecture

```text
app/                  Next.js pages, metadata, review API route
components/           Individually scoped site sections and reusable UI
components/Map/       Google Maps and Leaflet/OpenStreetMap implementations
data/                 Central restaurant configuration and menu data
lib/maps/             Reusable map link helpers
types/                Shared content types
```

## Before launch

1. Replace all `isDemo` menu entries, gallery images, and development reviews with approved real content.
2. Add the verified phone, hours, ordering destination, and social profiles when available.
3. Update the Open Graph image and production site URL when the final domain is known.
4. Re-run `npm run typecheck` and `npm run build`.
