# Sigma Analytics

Brand portfolio for **Sigma Analytics** — data analysis, BI dashboards and KPI reporting.
Built with Next.js (App Router) and designed to deploy free on Vercel.

## Stack (all free tiers)

| Piece | What it does |
|---|---|
| Next.js (App Router) | Dynamic site: homepage + per-project case study pages (`/work/[slug]`) |
| Resend (free plan) | Delivers contact-form enquiries by email — 3,000/month free |
| Next.js built-ins | Dynamic sitemap, robots, web manifest, and Open Graph image generation |

No paid services are required. Content lives in `lib/content.js` — edit services/projects
there and the homepage cards, case study pages, metadata and sitemap all update.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: add a Resend API key to enable form email
npm run dev                  # http://localhost:3000
```

Without `RESEND_API_KEY` the contact form falls back to opening the visitor's email app.

## Deploy on Vercel (free)

1. Push this repo to GitHub, then in [vercel.com/new](https://vercel.com/new) import
   `iamadedo/sigma-analytics` — defaults are correct (Next.js, no config needed).
   Or from this directory: `npx vercel --prod`
2. Optional but recommended: add environment variables (Settings → Environment Variables):
   `RESEND_API_KEY` (from [resend.com](https://resend.com)), `CONTACT_TO_EMAIL`,
   `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` (your production URL, or custom domain).
3. Until your own domain is verified in Resend, keep `CONTACT_FROM_EMAIL` as
   `Sigma Analytics <onboarding@resend.dev>` so form email works immediately.

## Admin (Firebase CRUD)

Site admins manage case studies from **`https://<your-domain>/admin`** — a web page
on the deployed site, usable from any machine with a browser. Nothing runs locally.

How it works:

- **Auth:** Firebase Authentication (email/password). You create the admin user in the
  Firebase console; sign-in mints a 5-day httpOnly session cookie (Firebase session cookie).
- **API:** `/api/admin/*` route handlers verify the session server-side, then read/write
  Firestore via the Admin SDK. Clients never touch Firestore directly — `firestore.rules`
  denies all client data access. Optional `ADMIN_EMAILS` env var allowlists who may administer.
- **Data:** `projects` collection (one document per case study). Public pages read published
  projects server-side and revalidate instantly on every admin save — no redeploy needed.
  Until Firebase is connected (or the collection is empty), the site falls back to the
  bundled samples in `lib/content.js`. First login offers a one-click **Import sample projects**.

One-time Firebase setup (from any machine, ~5 minutes, free Spark plan):

1. [console.firebase.google.com](https://console.firebase.google.com) → create project →
   **Authentication** → enable Email/password → create the admin user.
2. **Firestore Database** → Create database (production mode).
3. Project settings → **Add app → Web** → copy the config into the `NEXT_PUBLIC_FIREBASE_*`
   Vercel env vars. Project settings → **Service accounts** → Generate new private key →
   set `FIREBASE_SERVICE_ACCOUNT_JSON` (whole JSON, single line) in Vercel. **Secret — never commit.**
4. Optionally deploy the deny-all rules: `npx firebase-tools deploy --only firestore:rules`
   (needs `firebase.json`, included), or paste `firestore.rules` in the console instead.
5. Set `ADMIN_EMAILS` to the admin email(s), redeploy, then visit `/admin/login`.

## Placeholders to replace

- The three projects in `lib/content.js` are sample case studies — swap in real client work
  (same fields: `problem`, `summary`, `result`, `metrics`, `body`, `tags`).
- `hello@sigma-analytics.com` is the contact address — change `CONTACT_TO_EMAIL` in Vercel
  and `NEXT_PUBLIC_CONTACT_EMAIL` if needed.
