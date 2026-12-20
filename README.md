# FormDigit

Intelligent document processing: upload forms, invoices and scans → classify → extract (Gemini) → rule-based validation → human review → JSON/CSV export.
Stack: Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Supabase (Auth, Postgres, Storage, RLS) · Gemini API · Stripe Payment Links.

## 1. Supabase setup (required once)
1. Open the Supabase dashboard → **SQL Editor** → paste and run `supabase/schema.sql`. It creates tables, RLS policies, the signup trigger and the private `documents` storage bucket.
2. **Authentication → URL Configuration**: set *Site URL* to your domain and add `https://YOUR-DOMAIN/auth/callback` to *Redirect URLs*.
3. Copy the **service_role** key (Project Settings → API) into the server env var `SUPABASE_SERVICE_ROLE_KEY`. Never expose it to the browser.

## 2. Environment variables
See `.env.example`. Public variables (`NEXT_PUBLIC_*`) are baked in at **build time**, so set them before running `npm run build`.
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase client (public by design; protected by RLS) |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER / PROFESSIONAL / BUSINESS` | Stripe Payment Links ($47 / $57 / $97) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only: Stripe webhook writes plan changes |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Server only: document AI (default `gemini-2.5-flash`) |
| `STRIPE_WEBHOOK_SECRET` | Server only: verifies webhook signatures |

## 3. Stripe (verified payments)
Add a webhook endpoint `https://YOUR-DOMAIN/api/stripe/webhook` for `checkout.session.completed` and `checkout.session.async_payment_succeeded`, then set `STRIPE_WEBHOOK_SECRET`. The billing page appends `client_reference_id` (user id) to each Payment Link; the webhook verifies the signature, maps the paid amount (4700/5700/9700 cents) to a plan and upgrades the profile. **A redirect alone never upgrades an account.** Without the webhook secret + service-role key, upgrades will not apply.
Payment Links must charge exactly $47, $57 and $97 for the amount→plan mapping to work (edit `PLAN_BY_AMOUNT` in `app/api/stripe/webhook/route.ts` if prices change).

## 4. Deploy on Hostinger (Node.js Web App / Business Cloud)
1. Push this repo to GitHub, then in hPanel → **Websites → Add website → Node.js Apps** → import the GitHub repository.
2. Settings: Framework **Next.js** (or Other), Node **20+**, Build command `npm run build`, Start command `npm start` (runs `server.js`, which honours Hostinger's `PORT`), Entry file `server.js`.
3. Add every variable from the table above under **Environment variables**, then deploy. Re-deploy after changing any `NEXT_PUBLIC_*` value.
4. Point your domain at the app and enable SSL, then update the Supabase Site URL / redirect URLs (step 1.2).
5. For VPS hosting: `npm ci && npm run build && PORT=3000 npm start` behind Nginx/PM2 (`pm2 start server.js --name formdigit`).

## 5. Local development
```
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

## Known limitations
- AI extraction needs a valid `GEMINI_API_KEY`; without it uploads work but processing reports a clear error.
- Plan limits (150 / 600 / 2,500 documents per month) and plan names are product decisions in `lib/plans.ts`; only the prices were specified.
- Stripe Payment Links do not manage cancellations or renewals inside the app; use the Stripe customer portal for that.
- No SSO, team/organisation sharing, or third-party integrations (export is JSON/CSV only).
- Test Stripe links (`buy.stripe.com/test_…`) are in use; swap in live links before launch.

## Reference audit (what was matched)
Audited from the live reference: homepage section order (hero → analyst quote → ratings grid → solution animation → feature rows → benefits → customers → resources carousel → "Get started" form), nav groups (Platform / Solutions / Resources / Company), footer columns, inner-page template (hero → feature rows → pipeline → accordion → document types → related resources → FAQ → form), the industry page inventory (9 industries) and company pages (about, careers, AI ethics, newsroom, contact, security, subprocessors, privacy, terms).
Deliberately **not** reproduced, because they would be false for a new product: analyst awards, customer logos, testimonials, leadership/investor bios, "See how we do it" demo/video and demo library. Per the brief, the header carries **Get started** and **Sign in**.
Not reproducible: the reference's proprietary fonts/artwork (Instrument Sans + original CSS/SVG art used instead) and the authenticated application UI.
