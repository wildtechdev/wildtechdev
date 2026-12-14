# WildTech Development: Project Log

A continuity document for resuming work in a fresh Cowork session. Read this end-to-end before making any non-trivial changes. Last updated July 7, 2026.

---

## Quick start for a fresh session

1. Read this file end-to-end.
2. Read `AGENTS.md` (Next.js 16 has breaking changes from training-data Next.js).
3. Read `src/app/will-mccants/page.tsx`: this is the canonical narrative source. When facts conflict elsewhere on the site, the founder page wins.
4. The user cannot run git from inside Cowork. To deploy, edit `push.command` with the right commit message, then ask the user to double-click it in Finder.
5. Trust the data in `src/lib/work.ts` (case studies) and `src/lib/posts.ts` (journal) as the canonical content sources.

## Stack and infrastructure

- **Framework:** Next.js 16.2.3, App Router, Turbopack, TypeScript
- **Styling:** Tailwind v4 with `@theme` (NOT `@theme inline`; see Architecture notes)
- **Hosting:** Vercel, auto-deploy on push to `main`
- **Domain:** `www.wildtechdev.com`. Non-www redirects to www. All canonicals must use www.
- **Email:** Resend, sending-only restricted API key set as `RESEND_API_KEY` in Vercel env
- **Editor of record:** The user runs the project from `/Users/willsmachine/Projects/wildtechdev/`

## Hard rules (do not violate)

- **No em dashes anywhere on the site.** The user has a strict preference. Use commas, periods, or parentheses instead. Also no double-hyphen (`--`) substitutes.
- **Do not mention Anthropic or Claude built the site.**
- **Do not name the local men's society or the mentor.** The founder page generalizes this for a reason.
- **Generalize the pandemic story** in the bio. Do not name specific cities or countries beyond what the founder page already does.
- **The founder's 2012 pardoned offense is sensitive.** Reputation work is handled with care; no judgment, no flippant phrasing.
- **All canonical URLs must use `www.wildtechdev.com`.** Never use the apex `wildtechdev.com` in `alternates.canonical`, sitemap, or JSON-LD.

## Site structure

Routes:
- `/` home
- `/work` and `/work/[slug]` case studies (6 products)
- `/products`
- `/services` and `/services/netsuite` (dedicated NetSuite consulting page, added Oct 2026)
- `/about`
- `/will-mccants` (founder page, canonical narrative)
- `/contact`
- `/press`
- `/process`
- `/faq`
- `/now`
- `/uses`
- `/journal` and `/journal/[slug]` (14 posts)
- `/privacy` and `/privacy/we-the-people-your-rights` (the WTP privacy is noindex and NOT in sitemap)

Case study slugs in `src/lib/work.ts`: `viking-sensors`, `we-the-people-your-rights`, `spirits-of-charleston`, `spirits-of-savannah`, `ez-fuse-tester`, `churchd`.

Brand domain map:
- `vikingsensors.com` = Viking Sensors LLC (the hardware company)
- `vikingsense.com` = the software dashboard (under WildTech Ventures)
- `churchd.com` = Churchd platform
- These are NOT the same brand, do not conflate them.

## Architecture notes

### Theming (light + dark)

- Default theme is dark (the brand identity).
- Light mode is opt-in via the sun/moon toggle in the navbar.
- Implementation lives in `src/app/globals.css`. The `@theme` block defines dark values. A `[data-theme="light"]` selector overrides each color variable for light mode.
- **CRITICAL:** Use `@theme` NOT `@theme inline`. The `inline` variant bakes static values into Tailwind utility classes at build time and breaks runtime theme switching. The override only works because utilities reference `var(--color-*)`.
- `src/components/ThemeProvider.tsx` is a client component that reads localStorage and applies `data-theme` to `<html>`.
- An inline no-flash script in `src/app/layout.tsx` runs before React hydrates to set the theme before paint.
- **Brand accent is the 2026 logo's burgundy family (July 2026 rebrand; was green).** Tokens are `--color-accent` / `-dark` / `-bright` / `-glow`; utilities are `text-accent`, `bg-accent`, etc. (the old `*-green` utilities no longer exist). Accent is theme-tuned: lifted wine `#c9515c` on dark, the logo's true deep maroon `#7d2730`/`#63171d` on light. Glows everywhere derive from the token via `color-mix(... var(--color-accent) ...)`, so future palette changes are a globals.css edit. Only satori OG images, email templates, and favicon.svg carry burgundy hex literals (they cannot use CSS vars). `--color-logomark` colors the LogoMark tree: cream on dark, maroon on light.
- Light palette: page bg is soft cream `#fafaf9`, cards lift to pure white `#ffffff` (inverted-elevation logic vs dark where surface is lighter than page).
- **Decorative glows:** every radial-gradient glow div carries the `section-glow` class; light mode dims them via `--glow-opacity`. Glow-pulse keyframes read `--glow-pulse-lo/hi` vars (also dimmed in light). New glows must include `section-glow` in className.
- **Product card hover tints:** `.accent-tint` + `--tint-dark`/`--tint-light` inline vars (see HomeProductCard). Never use dark-950 Tailwind tints directly; they look muddy on white.
- **Never hardcode dark hexes for surfaces** (`bg-[#070a0f]` style); use the theme tokens. The three light-mode bugs fixed in July 2026 all came from hardcoded dark values.

### Home product cards (clickability)

- `src/components/HomeProductCard.tsx` uses a stretched Link overlay so the whole card navigates to the case study page for that product.
- `TiltCard` parent uses `transform-style: preserve-3d`. This makes `z-index` meaningless between siblings with different `translateZ` values.
- Therefore: the overlay Link has `translateZ(30px)` and the inner App Store link has `translateZ(40px)`. The mockup wrapper at `translateZ(20px)` is behind both.
- Each `HomeProduct` has a `caseStudySlug` field linking to `/work/${slug}`.

### Typography

- Smallest text sizes were bumped from `text-[10px]` to `text-[11.5px]` and `text-[11px]` to `text-[12px]` across the site for readability while preserving the tracked-uppercase aesthetic.
- Do not regress these in new components.

### SEO and structured data

- Each page has its own JSON-LD where appropriate (WebPage, Person, Organization, ProfilePage, FAQPage, BreadcrumbList, LocalBusiness, WebSite + SearchAction).
- Founder page uses `ProfilePage` wrapper, Person `disambiguatingDescription`, comprehensive `sameAs` array.
- Sitemap is at `src/app/sitemap.ts`. Do not list noindex pages in it (they send contradictory signals).
- Per-page dynamic OG images via `@vercel/og` route at `src/app/api/og/route.tsx`. OG images stay dark-only (they render as standalone PNGs, no theme system).

## Recent work (most recent first)

- **December 14, 2026: NetSuite practice page gained a ninety-day track record section.** Will supplied a folder of about 120 internal progress reports from his day job (Director of E-Commerce at MSI-Viking Gage, Sept 14 to Dec 13) and asked the site to say much more about his NetSuite abilities. Decisions made with Will: client stays ANONYMOUS on the site ("a national industrial metrology and calibration distributor", matching the Viking Sensors case study's framing); numbers are HYBRID (operational counts, time savings, volumes, and release pace are fine; NO revenue or profit figures, and by my judgment also no staff names, no customer names, no vendor names, no phone numbers). New "Proof / Ninety days inside one NetSuite shop" section on /services/netsuite with seven dated receipts, all verified against the PDFs: 14 calibration portal releases in seven weeks (1.1.6 to 1.14.0, forgiving gage-ID search, certificate fixes, ~4,300 views from 142 customers), 27 operations dashboard releases (Oct 23 to Dec 9, bot and email-scanner filtering), Google Shopping approvals 12.5K to 36.4K within an hour of a nightly NetSuite weight feed, the AI phone line built in two days, one-click marketplace pick tickets (an hour every Monday to one click), the phone payments analysis (1,643 a year, ~300 staff hours, 98% invoice payments) with pay links shipped in December, and the overnight search index outage handled by mid morning with alerts shipped the next day. Closing paragraph cites "more than a hundred" written progress reports since September. Services page NetSuite blurb cites the same pace, and both "national industrial distributor" phrases became "national industrial metrology and calibration distributor" for consistency. CLAIMS NOTE: the SuiteScript-conversion-pace report in the folder documents a colleague's 112 conversions (Will authored the analysis, not the scripts), so conversion counts were deliberately NOT claimed. Will's "more NetSuite than anyone in Charleston" superlative was not printed: unverifiable. Report PDFs live at ~/Library/Mobile Documents/com~apple~CloudDocs/Downloads/"Progress Reports thru 12-13-26" if receipts ever need rechecking.

- **December 14, 2026: weekly journal post, "If your computer died tomorrow, what would your business lose? A plain-English backup plan" (`small-business-backup-plan`).** Topic: backups for small businesses: listing what needs a backup, the 3-2-1 rule in plain English, sync services versus true backups (deletions, bad saves, and ransomware sync too), a four-step setup (Time Machine or File History to an external drive, a cloud backup service, one disconnected copy, separate logins with two-factor), exporting data from online apps and checking email retention, website backups by build type, and testing a restore. No tldr. Tags Small Business, Security, Tutorial; about 1,510 words, 8 min. Cross-links: website-account-ownership-checkup, fake-domain-renewal-notices, website-builder-vs-custom-site. Towns used: North Charleston (twice), Daniel Island, Mount Pleasant, plus "the Lowcountry" (generic examples only). Claims checked by web search this run and linked in the post: CISA's "back up business data" page describes the 3-2-1 rule (cisa.gov/back-business-data); the FTC's small business ransomware guidance recommends offline, off-site, encrypted backups of essential business information (ftc.gov/business-guidance/small-businesses/cybersecurity/ransomware). cisa.gov and ftc.gov were not reachable from the routine sandbox, so those were verified via search results only. No statistics or prices used. Images: `public/journal/small-business-backup-plan-three-two-one.svg`, self-authored SVG (three copies, two kinds of storage, one off site, plus a test-the-restore bar). No photos.

- **December 7, 2026: weekly journal post, "How to ask customers for Google reviews without breaking the rules" (`asking-customers-for-google-reviews`).** Topic: reviews, going deeper than the local SEO post: getting the review link and QR code from Google Business Profile, asking every customer the same way, the shortcuts to skip (incentives, review gating, fake or bought reviews, on-premises pressure, "review help" sales calls), replying to good and bad reviews, reporting policy-violating reviews, and a weekly habit. No tldr. Tags SEO, Small Business, Tutorial; about 1,550 words, 8 min. Cross-links: local-seo-basics-small-business, website-account-ownership-checkup, fake-domain-renewal-notices. Towns used: West Ashley, James Island, Walterboro (generic examples only). Claims checked by web search this run and linked in the post: Google's prohibited content policy bars incentives for posting, changing, or removing reviews, prohibits discouraging negative reviews or selectively soliciting positive ones, and warns against pressuring customers to review on the premises (support.google.com/contributionpolicy/answer/7400114); Google's tips page gives the Get more reviews link and QR code and suggests thank-you emails and receipts (support.google.com/business/answer/7035772); the FTC finalized its rule on fake reviews and testimonials in August 2024 (effective Oct 21, 2024), covering fake and purchased reviews and incentives conditioned on sentiment (linked to the FTC press release). support.google.com and ftc.gov were not reachable from the routine sandbox, so those were verified via search results only. Post includes an explicit "not legal advice" line. No statistics or prices used. Images: `public/journal/asking-customers-for-google-reviews-loop.svg`, self-authored SVG (four-step review loop plus a never-do list). No photos.

- **November 30, 2026: weekly journal post, "Who holds the keys to your website? A one-afternoon ownership checkup" (`website-account-ownership-checkup`).** Topic: account ownership and access for small businesses: the six keys (domain registrar, website platform, business email admin, Google Business Profile, Google Search Console, password manager), how to check who controls each, asking for ownership transfers rather than passwords, letting helpers stay as invited users, a one-page account record, and a yearly review habit. No tldr. Tags Small Business, Security, Web, Tutorial; about 1,575 words, 8 min. Cross-links: fake-domain-renewal-notices, free-email-forwarding-custom-domain, local-seo-basics-small-business, twenty-dollar-website-setup. Towns used: Johns Island, Summerville, Moncks Corner (generic examples only). Claims checked by web search this run: Google Business Profile has one primary owner plus owners and managers, managers cannot add or remove users, primary ownership can be transferred (linked to support.google.com/business/answer/3403100); Search Console allows multiple owners. support.google.com itself was not reachable from the routine sandbox, so those were verified via search results of the Google help pages only. No statistics or prices used. Images: `public/journal/website-account-ownership-checkup-keyring.svg`, self-authored SVG (six account cards). No photos.

- **November 25, 2026: logo made immune to Chrome's Auto Dark Mode (white blob fix).** Will's work Chrome runs the experimental Auto Dark Mode flag, and the hero tree showed a white leaf-shaped blob plus white speckles. Root cause, confirmed by local reproduction: Auto Dark forces pages to report prefers-color-scheme light so it can darken them itself; the site then serves its light theme and Chrome machine-inverts it, keeping the big maroon tree dark but leaving LogoMark's small knockout paths (painted in --color-black, the page background color) light, so they float as white blobs. Fix in two parts: (1) LogoMark.tsx now cuts the 22 stipple knockouts as genuine holes with an SVG mask instead of painting them in the background color; a knockoutId prop keeps mask ids unique across the navbar, hero, and footer instances. This also fixes knockouts over gradient backgrounds (they used to paint flat --color-black over the hero glow). (2) layout.tsx viewport now declares colorScheme "dark light" so force-dark browsers know the site has a native dark theme. Verified all four combinations (light/dark theme, with/without force dark) via headless Chrome with --enable-features=WebContentsForceDark; that flag combo is the way to reproduce Auto Dark locally (add --force-dark-mode to also force the dark media query). Note the knockout path d-strings now live in the KNOCKOUTS array inside the mask; the paths are still generated from public/WildTech_logo_2026.svg, do not hand-edit.

- **November 25, 2026: the Vercel favicon is finally gone.** Will spotted that browser tabs still showed the Vercel triangle: src/app/favicon.ico was the untouched create-next-app default, and Next auto-serves app/favicon.ico at /favicon.ico, overriding the metadata icons. Deleted it, and regenerated the entire icon family from the interim maroon W tile (serif italic W in cream #f5f6f8 on #63171d, matching favicon.svg): new public/favicon.ico (hand-packed 4.7KB ICO with PNG-compressed 16/32/48 entries; npx png-to-ico produced a bloated 285KB file, avoid it), favicon-16x16.png, favicon-32x32.png, android-chrome-192x192.png and -512x512.png (rounded corners, transparent), and apple-touch-icon.png (180px full-bleed square, since iOS applies its own mask). That replaces the last of the old green-branded icon PNGs from May. Pipeline note: headless Chrome renders tiny windows (under roughly 500px) incorrectly on this Mac; render at 512 and downscale with sips. The optional simplified tree glyph from the rebrand TODO remains open if Will ever wants the oak mark instead of the W tile.

- **November 25, 2026: weekly journal post, "That domain renewal notice in the mail is probably a scam: how to check in two minutes" (`fake-domain-renewal-notices`).** Topic: scam avoidance, specifically fake domain expiration letters and emails (domain slamming and card-phishing renewal pages): red flags, the log-in-yourself check, what to do if you already paid (bank first, check the real registrar, transfer lock, report), hardening (know your registrar, auto-renew, transfer lock, two-factor, tell whoever pays the bills), and the same pattern in other scams. Includes a tldr card (links to lookup.icann.org and reportfraud.ftc.gov). Tags DNS, Security, Small Business, Tutorial; about 1,540 words, 8 min. Cross-links: what-is-a-naked-domain, website-builder-vs-custom-site, twenty-dollar-website-setup, local-seo-basics-small-business. Towns used: Mount Pleasant, Goose Creek, Beaufort (generic examples only). Claims verified by web search this run and linked in the post: ICANN says it does not process registrations or collect fees from registrants (ICANN blog, Sept 29, 2014, "Be Careful What You Click"); ICANN's free registration data lookup tool at lookup.icann.org; the FTC takes scam reports, including business impersonation and no-loss reports, at ReportFraud.ftc.gov. No statistics or prices used. Images: `public/journal/fake-domain-renewal-notices-check-flow.svg`, self-authored SVG (four-step check flowchart). No photos.

- **November 24, 2026: weekly automated journal post routine created.** A scheduled cloud agent (claude.ai routine trig_01KR9ucEy2DviQmhqofiPKM2, Opus model, no MCP connectors, manage at https://claude.ai/code/routines) now runs every Monday at 13:00 UTC (8am Eastern in winter, 9am in summer) and, at Will's explicit direction, COMMITS AND PUSHES DIRECTLY TO MAIN: one new small-business journal post per week in posts.ts, plain-English voice, 2 to 4 cross-links to existing posts, a few Lowcountry town names sprinkled naturally for local SEO, at least one self-authored SVG diagram in public/journal/ (white background, maroon #63171d accents), photos only when public domain or CC0 with the license verified and recorded. Its prompt enforces the hard rules (no em dashes, no Anthropic/Claude/AI mentions, first person as Will, claims discipline: no invented clients/stats/prices, numbers only with a verified source), requires lint plus build to pass before pushing, requires git pull --rebase first, and logs each post here in Recent work with image sources and licenses. Local sessions: expect a new commit on main most Mondays, pull before pushing. If a week's post misfires, debug via the routine's run log on claude.ai.

- **November 24, 2026: /uses page deleted at Will's direction.** Will asked what the page was for, heard the uses.tech convention explanation plus the warning that it carried unverified personal gear claims (keyboard, desk, task apps), and chose to ditch it completely. Removed: the route (src/app/uses/), the footer Company link, the sitemap entry, the command palette entry, and the FAQ sentence pointing readers at /uses. Added a permanent 308 redirect /uses -> /services in next.config.ts since the URL was indexed and in the sitemap. The TechMarquee header comment no longer cites /uses as a corroboration source. OPEN ITEM for Will: with /uses gone, these homepage marquee items have no on-site corroboration anywhere (several never did): Supabase, PostgreSQL, ESP32, Arduino, C++, WebSockets. Either trim them from TechMarquee.tsx or corroborate them in a case study stack; Will has not yet decided.

- **November 24, 2026: shepherdshammer.com added as web proof on /services.** Will and family launched shepherdshammer.com free of charge (James's family-run handyman and renovation business in Walterboro, SC; live site verified: "Done the Right Way. Not the Quickest Way.") and wanted it mentioned as further proof of web experience. The Web Development entry on /services gained a closing sentence naming both real-world launches (harborviewpc.org and shepherdshammer.com) and the per-service `proof` field became a `proofs` array rendering a flex-wrap row of links (external hrefs open in a new tab), so Web Development now shows three: See it live: shepherdshammer.com (external), Read the build story: harborviewpc.org (journal post), See it shipped: Churchd. Deliberately NOT a /work case study (matching the church precedent: friends-and-family builds are mentions, not listed products) and the free-of-charge detail is deliberately not stated on the services page.

- **November 17, 2026: answer-first TLDR card on the New Outlook journal post.** The site's top Google impression page is /journal/new-outlook-drag-and-drop, and search visitors arriving for the drag and drop fix were getting a nine minute diagnosis story with the product link at the very bottom. New shared component src/components/TldrCard.tsx renders a "Just want the fix?" panel (plain-English answer, solid Get DragIn1 free button to /dragin1, ghost Add the Chrome extension button to the Web Store) between the post header and the body, driven by a new optional Post.tldr field in posts.ts. Only the New Outlook post defines one today; any post or page that ranks on problem searches can adopt the component. NOTE: a tldr was briefly shipped on the /work/dragin1 case study the same day (commit 1684d3c) and reverted at Will's direction when he clarified the Google lander is the journal post; the case study is back to its original design.

- **November 17, 2026: pandemic story removed from the founder page.** At Will's direction the March 2020 reverse-engineering demo paragraph came out of /will-mccants entirely; the only surviving detail is a single closing sentence on the instructor paragraph above it ("He finally retired from the road in November 2020."). The story appeared nowhere else on the site (verified by grep). This tightens the existing hard rule about generalizing the pandemic story.

- **October 25, 2026: dedicated NetSuite consulting page.** New static route at /services/netsuite (src/app/services/netsuite/page.tsx) in the services index visual language: six offering rows (SuiteScript 2.1 development, workflow and process automation, reporting and SuiteQL, integrations, AI assisted operations as the differentiator, admin cleanup and rescue), an operator-not-consultant band, an honest-fit paragraph, and a contact CTA. Positioning is grounded in verifiable reality: Will runs NetSuite daily inside a national industrial distributor (consistent with the founder page; employer deliberately unnamed here) and the AI assisted operations copy describes automations that actually exist. Also: a seventh NetSuite row on /services (slotted 06 before Hardware) with a Go deeper link, Service offer added to the index JSON-LD, the new page has its own Service + BreadcrumbList JSON-LD and /api/og social image, sitemap gained the route (and /services lastModified bumped to Oct 25), and the command palette gained a NetSuite entry. Verified: typecheck, eslint, build (page prerenders), light theme visually, dark theme by token identity with the proven services index. No em dashes.

- **July 24, 2026: newsletter retired.** Despite the July 21 hardening, bot signups kept trickling in daily (rotating IPs across serverless instances sidestep per-instance limits), so Will retired the newsletter entirely. Removed: the footer signup, both journal signup blocks (replaced with RSS pointers), and `NewsletterSignup.tsx` (deleted; in git history with the old hardened API if it ever returns, in which case rebuild it with double opt-in). `/api/subscribe` is now a deliberate no-op stub answering `{ok:true}` so lingering bots get a convincing success while nothing sends, notifies, or stores, ever. Privacy policy updated to match (newsletter references removed, retirement noted, Last updated bumped to July 24). RSS (`/feed.xml`) is the sole subscription mechanism. Separately: Will's DMARC report flood traced to `rua=mailto:info@wildtechdev.com` in the `_dmarc.wildtechdev.com` TXT record on Namecheap DNS; fix is his (drop the rua tag), not a code change.
- **July 22, 2026: full burgundy rebrand plus the 2026 logo.** Will delivered the new oak-circuit logo (`public/WildTech_logo_2026.svg`, maroon `#63171d` and black with Charter wordmark text) and chose a full accent rebrand from green to the logo's burgundy family. Shipped in two pushes: (1) `LogoMark.tsx` (script-generated from the SVG, art only, currentColor + knockouts in the page bg token) in the navbar and footer with the `--color-logomark` token; (2) the rebrand: green tokens renamed to the semantic `--color-accent` family with theme-tuned values (dark: wine `#c9515c`/`#8f3540`/`#e07a84`; light: maroon `#7d2730`/`#63171d`/`#96343f`), all `*-green` utility classes renamed to `*-accent` across 35 files, and every one of the ~108 hardcoded green literals converted to `color-mix(in srgb, var(--color-accent) N%, transparent)` token references (underscore syntax inside Tailwind arbitrary values), so glows/shadows/gradients now follow the theme automatically. Hex swaps where CSS vars are impossible: the 7 satori OG image files, both email templates (wine on the dark header band, deep maroon links on white bodies), the print stylesheet link color, and favicon.svg (maroon W tile, interim). Cursor label pill flipped to cream-on-burgundy text (dark-on-accent failed contrast once the accent went dark). Verified: typecheck, eslint, full build clean; visual pass on home and journal in both themes (green haze fully gone, warm wine/blush glows). Left alone on purpose: per-product card hover tint keys in `page.tsx`/`HomeProductCard` (product personalities, not brand), journal prose mentioning green as a word. STILL TO DO (needs Will/Firefly): outline the Charter wordmark text in the master SVG before using the full lockup as an image anywhere (Illustrator Type > Create Outlines), and a simplified tree glyph for favicon/app icons (the full mark is unreadable at 16px; app icon PNGs in public/ still show the old green branding). A bot flooded `/api/subscribe` with dotted-Gmail variants of one address (`a.nneh.ende.rson.6.1.1@gmail.com` style; Gmail ignores dots and plus tags, so every variant delivers to the same victim inbox). Each hit sent a welcome email to the victim and a notification email to info@, flooding both and risking spam complaints against the domain. Hardened the route with four layers, all documented in `src/app/api/subscribe/route.ts`: (1) best-effort per-IP rate limit (3 per 10 min, mirrors the contact API), (2) Gmail dot/plus normalization with a per-instance dedupe set (repeat and variant signups answer success but send nothing; failed sends release the slot so retries work), (3) a SUPPRESSED set for weaponized addresses (currently the one victim, compared normalized; add future ones there), (4) cross-site Origin rejection (honeypot-style silent success; localhost allowed for dev). Verified by simulated attack against the dev server: variants collapse to one processed signup, suppressed/honeypot/cross-origin all no-op with zero log lines, 4th request from one IP gets 429, legit signups still process. NOTE for Will: the in-memory limits are per serverless instance; for a hard guarantee enable a Vercel Firewall rate-limit rule on `/api/subscribe`, and check the Resend dashboard for quota burn from the attack.
- **July 21, 2026 (pushed and verified live, commits d6d362a / ccd95a0 / ea4468f): Harbor View journal post plus Prose image support.** Follow-ups in the same session: the post summary was reworded so the annual recurring bill "dropped to the price of a hamburger meal," and the twenty dollar website guide gained a dated closing update linking back to the Harbor View post (the hub now points at its proof). All three deploys confirmed live on production including the four images, RSS, homepage journal section, and sitemap. New post `rebuilding-my-home-church-website` (dated July 21, 8 min, tags Build Log/Charleston/Small Business/Web), written in first person as Will about rebuilding his home church's website (harborviewpc.org, launched June 26, 2026; full build history lives in `/Users/willsmachine/Projects/harborviewpc/PROJECT_LOG.md`). Claims verified against the vendor's public pricing page (worshiptimes.org/our-pricing): $47/mo matches their Platform tier, $6,697 plus $77/mo is their listed Studio Complete tier; vendor deliberately NOT named in the post, security story deliberately generalized (church authorized the feature; no dates, document names, or roadmap to archived copies). The Prose renderer and the RSS markdown-html renderer both gained standalone image figure support: `![alt](/journal/img.jpg "Optional caption")` renders a full-width bordered figure with a mono uppercase caption; post images live in the new `public/journal/` (harbor-view-new-site.jpg is a headless-Chrome hero screenshot of the live site, harbor-view-sanctuary.jpg and harbor-view-stained-glass.jpg are from the church shoot). The "before" image at `public/journal/harbor-view-old-site.png` is Will's own screenshot of the old WordPress homepage (the Wayback Machine's copy has no archived CSS), deliberately cropped to the header and stained glass hero only: the full screenshot showed the old vendor's name and logo in the footer (the post deliberately never names them) and small photos of identifiable people including kids. Do not swap in the uncropped version. Environment note: the sandbox needed `npm install --no-save lightningcss-darwin-arm64` for `next build` to run (native binary was missing from node_modules; Vercel builds are unaffected). Verified: typecheck, eslint, and full build clean; post renders correctly in the browser (TOC, figures, captions, cross-links); RSS emits figures with absolute URLs; post appears on the homepage journal section, journal index, and sitemap.
- **July 9, 2026 (fourth push, continued): full claims audit (see `CLAIMS_AUDIT.md`).** Verified every checkable factual claim against Apple's App Store API/listings and the live external sites. Corrected: Spirits of Savannah release year 2024 to actual January 2025 (case study, founder page, press timeline), Savannah JSON-LD ratingCount 8 to actual 3, EZ Fuse "mid 2024" to actual fall 2024 (released Oct 29), EZ Fuse "occasional one-star review" softened (app has a clean 5.0), WTP case study had absorbed the Churchd 12:15 AM domain story (removed) and claimed "eight weeks" (now "a matter of weeks"). CRITICAL: Apple has privacy policies registered at /spirits-privacy and /ez-fuse-privacy which were 404s; created accurate policy pages at /privacy/spirits and /privacy/ez-fuse-tester (noindex, not in sitemap) with permanent redirects from the registered URLs. Marquee trimmed to corroborated-only technologies (removed Firebase, Capacitor, GraphQL, Python pending Will's confirmation; ZEISS removed earlier at Will's direction). Verified accurate: all prices, Charleston's 10 ratings, both 5.0 claims, both verbatim testimonials (Charleston + EZ Fuse), Feb 1 2024 launch date, story counts. Flagged for Will in CLAIMS_AUDIT.md: the Ghostnay Savannah quote (could not load that listing's reviews), and rating counts drift so refresh JSON-LD counts when they change.
- **July 9, 2026 (fourth push): second improvement pass plus two user-reported fixes.** User fixes: removed ZEISS Optotechnik from the homepage tech marquee, and fixed the nav bleed-through/flashing (scrolled navbar was 85% translucent with backdrop-blur, letting the giant serif section numbers show through and causing paint glitches; now fully opaque `bg-black` with a lower 8px scroll threshold and color-only transition; mobile menu opaque too). Second pass items: CommandPalette no longer imports lib/posts (the full post bodies were shipping in the client bundle on every page; the layout now passes a slug/title/tags index as props), homepage gained a "From the journal" section (04) with the 3 latest posts, journal posts got a table of contents (4+ sections), hover heading anchors, a share row (copy link/email/LinkedIn/X, no tracking SDKs), and copy-to-clipboard buttons on code blocks (the standalone SPF/DMARC/List-Unsubscribe records in the spam and Resend posts were converted from inline code to fenced blocks so they get the button), RSS now includes full post HTML via content:encoded, new branded error page (app/error.tsx), guessable-URL redirects (/blog, /posts, /rss, /rss.xml, /feed), security.txt, print stylesheet, AVIF image format, form error colors fixed for light-mode contrast (.form-error), textarea field-sizing, services page case-study proof links, one new FAQ entry pointing at the small-business journal cluster, case study read times, and manifest id. Deliberately NOT consolidated: the product data triplication (home/products/work.ts) stays as-is; the shapes serve different purposes and a merge risks content drift for little gain.
- **July 9, 2026 (third push): journal cross-linking.** The Prose renderer now supports `[text](url)` links (internal `/paths` render as next/link, external as new-tab anchors, styled `text-green link-underline`). Added 26 in-content cross-references across all 13 posts so readers flow between related guides: the DNS/email cluster links to itself (explainer, Google Sites fix, forwarding, spam checklist, Resend setup), the small-business cluster links to itself (speed, local SEO, builder vs custom, twenty dollar setup), and the studio posts link to each other (iOS cost, EZ Fuse build log, what we build, Charleston). The twenty dollar post is the hub with 5 outbound links and inbound links from 6 posts. Every anchor was verified against real slugs; the content format doc at the top of `posts.ts` documents the link syntax.
- **July 9, 2026 (second push): the twenty dollar website capstone post** (`twenty-dollar-website-setup`, dated July 9). The complete shoestring stack for beginners: Google Sites, Namecheap domain, Cloudflare/redirect.pizza naked-domain fix, Namecheap Private Email, sitemap plus Search Console. Cross-references the naked domain guide, email forwarding comparison, spam post, local SEO post, and builder-vs-custom post. Prices kept as soft ranges so the post ages well. Includes the Namecheap promo-code tips (search for a discount code before buying; advertised promo prices are NOT auto-applied at checkout, the code must be pasted manually). Journal is now 13 posts.
- **July 9, 2026: journal updates.** A real reader (found us through the Google Sites redirect post!) hit a DNS error using the redirect.pizza method because an existing apex record was occupying `@`. Added a full troubleshooting section to that post ("If you get an error at this step, check for other @ records") covering the one-web-record-per-apex rule, the usual culprits (old A records, registrar parking, Namecheap URL Redirect records), the caution to leave MX/TXT records alone, and the intermittent-failure symptom when two A records coexist. Added a matching note to the Cloudflare path. Also added three new small-business posts in the existing plain-English voice: website speed (`small-business-website-speed`, June 18), local SEO (`local-seo-basics-small-business`, June 29), and builder vs custom (`website-builder-vs-custom-site`, July 8). Journal is now 12 posts.
- **July 7, 2026: full-site modernization pass (see `AUDIT.md`).** 100+ improvements across light mode (marquee strip, WTP privacy card, App Store badge hover, product card tints, dimmed glows via `.section-glow` and glow CSS vars), animation polish (cursor click feedback, idle-cancelling rAF loops, reduced-motion coverage for ping/spin/view transitions, animated FAQ accordions), the Prose renderer (bold, ordered lists, heading anchors; journal posts were showing literal asterisks), accessibility (skip link, palette combobox semantics and focus management, aria-live form status, Escape-to-close mobile menu), SEO (per-page OG images for case studies and posts which previously had none, Blog/CollectionPage/Article JSON-LD, stable sitemap dates, viewport themeColor), features (RSS at `/feed.xml`, journal search via `?q=` making the SearchAction real, site `/privacy` page, prev/next navigation on posts and case studies, footer socials and palette button), API hardening (honest contact failure responses, best-effort rate limit), and security headers in `next.config.ts`. Resolved the pending EZ Fuse origin conflict: case study and journal post now match the founder page's viral-video origin.
- Made journal posts sort by date automatically (newest first); fixed the google-sites post sitting out of order in the list
- Spread journal dates evenly over 6 months ending June 8, 2026
- Created this `PROJECT_LOG.md`
- Added subtle private-client wording across home, work, about, press, founder
- Trimmed press timeline to 6 entries; fixed Porter-Gaud (only attended 2 yrs, not alum) to Trident Tech; removed "deadlines" from press contact prompt
- Fixed home product card click-through bug (3D z-index)
- Audited press timeline vs founder page; corrected EZ Fuse Tester Halloween error (Halloween 2023 was the Spirits of Charleston origin, not EZ Fuse)
- Made home product cards clickable to case studies via stretched Link overlay
- Added top CTA buttons to `/work/[slug]` (View on App Store / Visit site, duplicates the bottom block)
- Diagnosed Search Console indexing; removed `/privacy/we-the-people-your-rights` from sitemap (noindex page); requested fresh indexing for `/services`
- Wave 1 + Wave 2 light mode shipped (CSS vars, ThemeProvider, ThemeToggle, palette rebalance, typography bumps)
- Numerous SEO improvements: LocalBusiness JSON-LD, WebSite + SearchAction, FAQ + FAQPage on founder, ProfilePage upgrade, name-variant redirects (`/will`, `/willmccants`, `/william-mccants`)

## Current SEO status

As of June 15, 2026:
- 10 of 18 pages indexed in Google Search Console (~71% of real indexable count)
- Real indexable count is ~14 (excluding 3 intentional redirects, 1 dead URL, 1 noindex privacy)
- `/services` was queued for fresh indexing; the non-www redirect error is in validation
- `/will-mccants` is ranking #1 for "Will McCants Charleston"
- LinkedIn is #2; the 2012 negative article is still #3 (off-site reputation work pending)

## Pending / open items

- **Off-site reputation work** (user's homework):
  - Email outreach to 2012 article publishers with pardon documentation
  - Google removal request
  - Crunchbase founder profile
  - Backlinks: LinkedIn profile, vikingsensors.com footer, churchd.com footer, GitHub bio
- ~~Set `RESEND_AUDIENCE_ID` env var~~ OBSOLETE: the newsletter was retired July 24, 2026 (see Recent work).
- **Task #81** (low priority): Investigate magnetic button click interception on contact form. May be an automation-only artifact.
- **Flagged in AUDIT.md, deliberately untouched:** `public/headshot.png` (unreferenced duplicate) and `public/products-source/` (source screenshots shipped publicly); founder-page "Porter-Gaud alum" phrasing vs the press correction; WTP privacy contact email being the personal address; product data triplicated across home, /products, and work.ts (candidate for a future `lib/products.ts` consolidation session).

## Key files

- `AUDIT.md`: July 2026 full-site audit; the categorized list of everything the modernization pass changed and why
- `src/app/privacy/page.tsx`: site privacy policy (indexed, in sitemap; distinct from the noindex WTP app policy)
- `src/app/feed.xml/route.ts`: journal RSS feed
- `src/lib/format.ts`: shared UTC-safe formatDate (use this, not ad hoc toLocaleDateString)
- `src/components/JournalList.tsx`: client-side journal search/filter (?q=), keeps /journal static
- `src/app/page.tsx`: home
- `src/app/will-mccants/page.tsx`: founder bio, **canonical narrative source**
- `src/app/press/page.tsx`: press kit (timeline, bios, facts, assets)
- `src/app/about/page.tsx`: company summary
- `src/app/work/[slug]/page.tsx`: case study template (top CTA + body)
- `src/app/work/page.tsx`: case studies index
- `src/lib/work.ts`: case study content (6 entries)
- `src/lib/posts.ts`: journal posts (14 entries)
- `src/app/sitemap.ts`: sitemap; do NOT add noindex pages here
- `src/app/layout.tsx`: root layout, contains the no-flash theme script
- `src/app/globals.css`: design system, theme variables (use `@theme` not `@theme inline`)
- `src/components/HomeProductCard.tsx`: clickable product card
- `src/components/ThemeProvider.tsx`: theme state
- `src/components/ThemeToggle.tsx`: sun/moon button
- `src/components/Navbar.tsx`
- `src/components/Footer.tsx`
- `push.command`: bash script for git push; user double-clicks in Finder

## Deploy workflow

The user cannot run git from inside Cowork.

1. Make edits as needed.
2. Edit `push.command` and update the commit message to describe what's changing (keep it on one line, no em dashes, prose style).
3. Use `mcp__cowork__present_files` to surface `push.command` so the user can double-click it.
4. The user runs the script in Finder; Vercel auto-deploys on push (typically ~75 seconds).
5. After the push, optionally verify on the live site using `mcp__Claude_in_Chrome__navigate` and `screenshot`.

## Conventions for journal posts

Dates in `src/lib/posts.ts` should look organically spaced. Currently 14 posts spread from `2025-12-15` to `2026-07-21`, roughly every 2 to 3 weeks. When adding a new post, pick a date close to "today" and update this log section if you reshuffle dates.

The exported `posts` array now sorts itself by date (newest first), so the order entries appear in the source no longer matters. You can add a new post anywhere in the `allPosts` array and reshuffle dates freely without re-sorting by hand.

## Conventions for case studies

Each case study in `src/lib/work.ts` has:
- `slug` (URL slug; matches HomeProduct `caseStudySlug`)
- `product` (display name)
- `title` (case study headline, different from product name)
- `summary` (used on /work index)
- `client`, `role`, `year`, `stack`, `metrics`
- `externalUrl` or `appStoreUrl` (case study top + bottom CTAs render based on these)
- `productAnchor` (anchor on /products for "See on products page" link)
- `mockup` (PhoneMockup id)
- `content` (case study body, markdown-ish)
