# Excel Plastics — Website

Corporate website for **Excel Plastics**, Sewree East, Mumbai, a family-led supplier of reprocessed PP and HDPE plastic granules.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript (strict) · Tailwind CSS 4 · Nodemailer · Zod · lucide-react · self-hosted fonts (Source Serif 4 + Source Sans 3).

---

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in SMTP at minimum
npm run dev                  # http://localhost:3000
```

Checks before deploying:

```bash
npm run lint
npx tsc --noEmit
npm run build && npm start
npm audit
```

## Where to change things

| What | File |
|---|---|
| Company name, phones, email, address, map links, social links | `data/company.ts` |
| Products (names, specs, applications, FAQs, images) | `data/products.ts` |
| Applications | `data/applications.ts` |
| FAQs | `data/faqs.ts` |
| Navigation | `data/navigation.ts` |
| **Section & hero images** | `data/images.ts` |
| Gallery images | `data/gallery.ts` |
| Temporary logo | `components/brand/Logo.tsx` and `app/icon.svg` |
| Colours & fonts | `app/globals.css` (`@theme` block) |

### Replacing images (factory photos, trucks, godown, machinery)

1. Put the photo in `public/images/sections/` (or `public/images/gallery/`). WebP or JPG, about 1600 px wide.
2. Change the `src` in `data/images.ts` (sections/hero) or add an entry to `data/gallery.ts` with a category (`Manufacturing`, `Godown`, `Packing`, `Dispatch`, `Raw Materials`).
3. Product photos: replace the file in `public/images/products/` **using the same file name**. No code change is needed.

Gallery categories appear automatically once they contain an image.

### Stock photographs

Scene photos (machinery, godown, sacks, trucks, crates) are royalty-free **Pexels** images (Pexels License: free for commercial use, no attribution required). They are listed in `data/images.ts` → `stock` and served through Next.js image optimisation from the site's own domain (`images.pexels.com` is allowed in `next.config.ts`). Replace any of them with Excel Plastics' own photos by changing the entry's `src` to a local file.

### Factory videos

`components/media/LoopVideo.tsx` plays short, silent, looping clips. It only plays while on screen and respects reduced-motion settings.

1. Export a 5–10 s clip as MP4 (H.264), muted, about 720 px wide, under ~2 MB (e.g. `ffmpeg -i in.mp4 -an -t 8 -vf scale=720:-2 -c:v libx264 -crf 27 -preset veryfast -movflags +faststart out.mp4`).
2. Put it in `public/videos/` and add it to `data/videos.ts` with a poster image.
3. Render `<LoopVideo src=… poster=… label=… className="absolute inset-0 h-full w-full object-cover" />` inside any image slot (e.g. the homepage operations band).

### Replacing the logo

Replace the SVG in `components/brand/Logo.tsx` (or render an `<Image>` of the official logo there) and replace `app/icon.svg`. Every page uses this one component.

### Adding social links

Fill the URLs in `company.social` in `data/company.ts`. Empty values are never shown.

## Enquiry system

Three forms post to three API routes:

| Form | Page | Endpoint |
|---|---|---|
| General enquiry | `/contact`, homepage | `POST /api/enquiry` |
| Free sample | `/request-sample` (`?product=slug` prefills) | `POST /api/sample` |
| Quotation | `/request-quote` (`?product=slug` prefills) | `POST /api/quote` |

Each submission emails the company (`ENQUIRY_TO`) and, if the customer gave an email, sends them a fixed-text acknowledgement. Nothing is stored in a database.

If SMTP is not configured, forms show a friendly message with the phone and WhatsApp number (HTTP 503). They do not fail silently.

### Gmail SMTP

1. Turn on 2-Step Verification on the Google account.
2. Create an **App Password** (Google Account → Security → App passwords).
3. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER=<gmail>`, `SMTP_PASS=<app password>`, `SMTP_FROM=<same gmail>`.

For better deliverability once the domain is bought, use a domain mailbox (e.g. Hostinger email, `enquiry@excelplastics.in`) and set up SPF/DKIM.

## Deploying to Vercel

1. **GitHub:** create a private repository and push this project (`.env.local` is git-ignored; never commit secrets).
2. **Vercel:** New Project → import the repository. Framework preset: Next.js (auto-detected).
3. **Environment variables** (Project → Settings → Environment Variables), for Production and Preview:
   - Required: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `ENQUIRY_TO`
   - Recommended: `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
4. **Deploy**, then test every form on the live URL and confirm the emails arrive.
5. **Production checks:** see `SECURITY.md` → *Deployment checklist*.

### Connecting the Hostinger domain later

1. In Vercel: Project → Settings → Domains → add `excelplastics.in` and `www.excelplastics.in` (or `excel-plastics.com`).
2. In Hostinger DNS: add the **A record** and **CNAME** values Vercel shows. Vercel issues the SSL certificate automatically.
3. Set `NEXT_PUBLIC_SITE_URL=https://www.excelplastics.in` (your final domain) in Vercel and redeploy. Canonical URLs, sitemap, Open Graph and JSON-LD all switch to the new domain.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console, and create a Google Business Profile with the **same name, address and phone** as the website.

## SEO / AEO / GEO

- Unique title, description, canonical and Open Graph for every page (`lib/seo.ts`).
- JSON-LD: LocalBusiness, WebSite, BreadcrumbList, Product (no invented prices, offers or ratings), FAQPage.
- `sitemap.xml`, `robots.txt`, `llms.txt` (factual site summary for AI search).
- Real 404 status for unknown product URLs (`proxy.ts`).

## Content rules followed

- Specifications are labelled **indicative**. No prices, certifications, capacities or testimonials are invented.
- The Blue granules and Reprocess Material show the polymer as *to be confirmed* until the company confirms it.
- Food-contact, potable-water and pharmaceutical suitability are never claimed.

See `SECURITY.md` for the full security architecture and testing checklist.
