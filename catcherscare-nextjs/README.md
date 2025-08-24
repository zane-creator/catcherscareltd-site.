# Catchers Care Ltd — Next.js on Vercel

This repo contains a minimal Next.js + Tailwind site.

## Quick Start
1. Install deps: `npm i`
2. Run locally: `npm run dev` (http://localhost:3000)
3. Build: `npm run build`
4. Start: `npm start`

## Deploy to Vercel
- Create a Vercel account at https://vercel.com
- New Project → Import this folder (or push to GitHub and import)
- Vercel auto-detects Next.js and deploys

## Connect Domain (IONOS)
- In Vercel → Project → Settings → Domains → add `catcherscareltd.co.uk` and `www.catcherscareltd.co.uk`
- At IONOS DNS, create:
  - A record for root `@` → `76.76.21.21` (Vercel IPv4)
  - CNAME for `www` → `cname.vercel-dns.com.`
- Keep **MX records** pointing to IONOS for email (do not change them).
- Optional (deliverability): set SPF/DKIM/DMARC recommended by IONOS.

## Contact Form
- Replace the placeholder Formspree action URL in `app/page.tsx` with your code (e.g., https://formspree.io/f/XXXXXX).
- Or swap to EmailJS/Netlify forms if preferred.

## Customisation
- Replace `/public/logo.png` with your logo.
- Edit colours in `tailwind.config.js` and `styles/globals.css`.
- Update SEO in `app/layout.tsx`.

© 2025-08-24 Catchers Care Ltd
