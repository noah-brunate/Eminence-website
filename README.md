# EMINENCE Company Website

A professional tech company marketing and lead-generation website for EMINENCE — showcasing Software Solutions, Cloud Hosting, Consultancy, and a portfolio of proprietary software products. Includes a blog, careers page, testimonials, contact forms, and a live chat support widget.

## Run & Operate

- `pnpm --filter @workspace/eminence-website run dev` — run the frontend (port assigned by env)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/db run migrate` — apply committed migrations in production
- Required env: `DATABASE_URL` — Postgres connection string
- Contact email env: `CONTACT_NOTIFICATION_TO` (defaults to `info@eminence.co.ug`),
  `SMTP_HOST`, `SMTP_PORT` (usually `465` for TLS or `587` for STARTTLS),
  `SMTP_USER`, and `SMTP_PASS`. Submissions are always saved to PostgreSQL;
  email delivery is skipped with a warning when SMTP credentials are incomplete.
- Booking administration: open `/admin/bookings` and sign in with email and password.
  Create or reset the account from the project root:
  `pnpm --filter @workspace/api-server admin:setup you@example.com`.
  This generates a password, prints it once, and writes `ADMIN_EMAIL` and a salted
  scrypt `ADMIN_PASSWORD_HASH` to the API `.env`. Save the password in a password
  manager. The old `ADMIN_API_KEY` is removed and no longer accepted.
- After setup, stop the existing API process and run
  `pnpm --filter @workspace/api-server dev` (builds and starts in development),
  then refresh the admin page. Exported environment variables override `.env`:
  remove stale `ADMIN_EMAIL` / `ADMIN_PASSWORD_HASH` overrides in your process manager.
- Production: run setup in the actual deployed API directory (local `.env` is not
  copied by the deployment script), rebuild both apps, and restart the API process.
  Serve the site and `/api` on the same origin over HTTPS with `NODE_ENV=production`;
  production session cookies are Secure. Ensure the process manager loads the API
  `.env` or has matching environment variables. Use a single API process: sessions
  and login limits are held in memory. Sessions expire after eight hours and all
  sessions end on restart. Multiple workers require a shared session/rate-limit store.
  The API expects one trusted reverse proxy; prevent direct public access to the API
  port so client IP rate limiting cannot be bypassed with forwarded headers.
- Admin authentication checks: `pnpm --filter @workspace/api-server test:admin`.
  The test uses a temporary localhost server and does not access the booking database.

## Stack

- pnpm workspaces, Node.js 20.19+, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Framer Motion, wouter (routing), react-hook-form + zod
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (v3), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec in `lib/api-spec/openapi.yaml`)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/eminence-website/src/pages/` — all page components (home, services/*, products, blog, about, careers, testimonials, contact, privacy, terms)
- `artifacts/eminence-website/src/components/` — shared components (navbar, footer, chat-widget, animations, theme-provider, ui/*)
- `artifacts/api-server/src/routes/` — API route handlers (contact, newsletter, careers, chat, content)
- `lib/api-spec/openapi.yaml` — OpenAPI contract (source of truth)
- `lib/db/src/schema/` — Drizzle schema files (contact-submissions, newsletter-subscribers, job-applications, chat-messages)
- `lib/api-client-react/src/generated/` — generated React Query hooks (do not edit)
- `lib/api-zod/src/generated/` — generated Zod schemas (do not edit)

## Brand

- Primary: `#1F3864` (deep navy)
- Accent: `#2563EB` (bright blue)
- Teal: `#0F6E56`
- Amber: `#C08B2C`
- Background: `#F8F9FB` / Dark: `#0D1117`
- Font: Inter (Google Fonts)

## Architecture decisions

- Forms (contact, newsletter, job applications, chat) save to Replit's built-in PostgreSQL via the Express API server — NOT Supabase (Replit provides its own DB; migrate to Supabase post-launch if needed).
- All static content (products, testimonials, blog posts, job roles, company stats) is served as hardcoded data from `artifacts/api-server/src/routes/content.ts` and `careers.ts` — no CMS.
- Dark/light mode toggle persists to localStorage via a ThemeProvider.
- API contract lives in `lib/api-spec/openapi.yaml`; never hand-write types that codegen produces.

## Product

- Home: hero with animated tagline, stats counter, services overview, featured products, testimonials carousel, blog preview, newsletter signup
- Services: Software Solutions, Cloud Hosting, Consultancy (with booking section) — each a dedicated page
- Products: portfolio grid + individual product detail pages
- Blog: listing + post detail pages
- About, Careers (with application form), Testimonials, Contact
- Live chat support widget (floating, persists across all pages)
- Dark/light mode toggle in navbar

## User preferences

- Dark mode support with toggle
- Live chat support widget
- Forms save to database

## Gotchas

- After any OpenAPI spec change, always run `pnpm --filter @workspace/api-spec run codegen` before touching the frontend.
- After adding new DB schema files, run `pnpm run typecheck:libs` before checking API server typecheck — otherwise module resolution fails.
- Do NOT use `zod.email()` or `zod.int()` in the OpenAPI spec (format: email / type: integer) — this project uses Zod v3; use plain `type: string` and `type: number` instead.
- `>` characters inside JSX text content must be escaped as `{'>'}` — particularly in code snippet display elements.
- All DB writes go through the Express API server using the service-role pattern (no client-side DB access).

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details

## Website content administration

Open `/admin` (the existing `/admin/bookings` address also works) and use the
existing administrator login. Website content includes products, full blog
articles, testimonials, job openings, statistics, and the fixed pages' text,
existing image URLs, contact links, social links and navigation labels. The
public page structure, styling, route structure and authentication stay in code.

The API now applies committed migrations before listening, then initializes the
existing dummy content in a transaction. `site_seeds` records completion. Seeding
never overwrites existing records and subsequent starts do not recreate deleted
content. Do not remove the seed marker to refresh data; use the admin editor.
New future seed versions should be separate, additive migrations/seed steps.
The API database account must be able to apply these migrations. The build copies
migration files into `dist/migrations`, which must be deployed with the bundle.

Use **Save draft** for private edits and **Publish changes** to update the public
website. Collection records can be added, unpublished or deleted. Fixed pages
cannot be added, hidden, reordered or deleted. Version checks prevent stale tabs
from overwriting newer edits. Public queries refresh on focus and periodically
within about a minute; publishing refreshes the current browser's query cache.

To hide an entire section, open **Content → Page text & links → Home** (or
another page). Under **Section visibility**, choose **Hidden** for the section
(for example **Stats**) and click **Publish changes**. Choose **Shown** and
publish to restore it. **Save draft** keeps visibility edits private. Existing
content defaults to shown; hiding preserves its text and collection records.

Software Solutions cards are managed under **Content → Capabilities**. Add or
edit a title, description and icon, set display priority, then publish. Drafts
stay private; unpublish hides a card and delete removes it. Each published card
keeps its Get in touch link to the Send a Message form. An additive one-time seed
imports the original six capabilities, including existing page-copy edits and
drafts. Restarting does not overwrite edits or recreate deleted cards. The page
text editor continues to manage headings and section visibility.
Public page text uses existing copy as a fallback if the content API is unavailable.

Blog article formatting supports paragraphs, `##`/`###` headings, `>` quotations,
`-` list items and `**bold**`. HTML is escaped, not executed. Image fields accept
hosted HTTP(S) image URLs; file upload/storage is not part of this implementation.

Product screenshots can be added in **Admin → Products** as PNG, JPEG or WebP
uploads (up to eight per product, 8 MB each), or as HTTPS image URLs. Publish the
product to show the first screenshot on featured cards and all screenshots on
the product page. Uploaded files are stored in `uploads/product-screenshots/`
under the application root, outside `dist` and outside Git. Back up this folder
and retain it when pulling code or rebuilding the app.
Browser metadata and individual public-page search titles/descriptions are under
**Page text & links → Seo**. Canonicals and metadata update in the browser; social
preview bots that do not render JavaScript may still read the shared HTML defaults.
See [the cPanel SEO deployment guide](deploy/CPANEL-SEO.md) for redirects, missing
pages, sitemap submission, and validation of the Google Search Console reports.

Under **Bookings & consultations**, open a booking's response panel to send a
general email, confirm an appointment or propose another time. Appointment entry
uses the administrator browser's timezone and the email displays the customer's
timezone. Messages go to the booking's stored email address. Internal notes are
never included. Mail server acceptance is recorded in response history; it does
not prove inbox delivery. SMTP must be configured or the response is recorded as
failed/unconfirmed. No automatic retries occur; check history before composing
another response after an uncertain send. A confirmed email changes status to
scheduled, and a first general/proposal response changes new to contacted.
Customer email replies go to the configured reply-to mailbox, not this panel.

Validation: `pnpm --filter @workspace/api-server test:content` creates and removes
an isolated temporary PostgreSQL database using the configured local database
account. It verifies migration/seeding, draft/public behavior, version conflicts,
validation, authentication/CSRF and response sending with mocked email transport.
No real emails are sent. Run `pnpm --filter @workspace/api-server build` first so
the test can use `dist/migrations`.

## c-panel deployment

- git push
- In c-panel terminal, website/Eminence-website (git pull)
- cp * -r ../../eminence-app
- mv ../../public_html/googleebfc21d97d78b4b7.html ../../
- cp -rf artifacts/api-server/dist/public/* ../../public_html/
- mv ../../googleebfc21d97d78b4b7.html ../../public_html/googleebfc21d97d78b4b7.html
- Restart the node server

### Homepage enquiries and delivery information

The Home page editor includes the four-step delivery process, five FAQ questions and answers, and the quick-contact label and link. The Delivery process and Frequently asked questions sections can each be shown or hidden through Section visibility. Save drafts and Publish using the existing CMS workflow. The default quick-contact action opens the Send Message form at `/contact#send-message`; the link can be changed in the editor.

The `home-enquiries-v1` content upgrade fills new Home fields and replaces untouched original hero/service copy. It preserves customized draft and published text independently, along with existing visibility settings. Project enquiry links use `/contact#send-message`.

### Live product showcase

The homepage shows a Live Products section immediately after Featured Products. It includes only published products with status Live, using their description, first four features, website URL, and screenshots from the Products CMS tab. Screenshots support thumbnail selection and an enlarged view. Products without screenshots use a text layout; the section disappears if there are no live products. Publish a different status or unpublish a product to remove it from this section.

Use Page text & links → Home to edit the section headings and button labels, or hide the entire section with Section visibility: Live products. Product ordering follows the Products collection order. The `home-live-products-v1` seed adds new text fields without replacing existing page edits.

### Optional product pricing

In CMS → Products, set Pricing visibility to Shown and enter Price with its currency and billing period. Pricing details can describe inclusions, setup fees, or other terms. Publish to display the pricing panel on the live product showcase and its product detail page. Pricing is hidden by default and never appears for Beta or Coming Soon products. Choose Hidden and publish to remove the panel while retaining your saved pricing. Existing products require no migration and display no pricing until configured.

### WhatsApp chat button

Edit the floating WhatsApp button number in CMS → Page text & links → Chat widget → WhatsApp number, then Publish. Include the country code (for example +256701251233); spaces, parentheses, and hyphens are allowed. Draft changes stay private. The existing Chat with us field controls the button tooltip text. The `whatsapp-number-v1` seed supplies the original contact number for existing installations without replacing later edits.

### StockFlow live product

The `stockflow-product-v1` seed adds StockFlow as a published Live product with five supplied screenshots covering its dashboard, purchases, stores, mobile store management, and overview. Pricing is "Contact us" and its website link is `https://stockflow.eminence.co.ug/`. Edit the description, features, screenshots, website URL, price, pricing details, and visibility in CMS → Products → StockFlow, then Publish.

Deploy both the compiled API and `dist/public` assets, then restart the Node application to add the entry to an existing installation. Later restarts preserve CMS edits, unpublishing, and deletion. Existing entries with the StockFlow slug are retained. The screenshots are bundled under `public/products/stockflow/` and are accepted by the product editor alongside uploaded screenshots.
