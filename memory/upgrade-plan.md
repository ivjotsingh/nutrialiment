# NutriAliment website upgrade plan

**Basis:** [competitive teardown](memory/competitive-teardown.md) + audit of `src/`, `index.html` and `public/`.
**Date:** 28 November 2026.
**Goal:** turn a beautiful one-page brochure into a self-qualifying, proof-led, booking-ready site.

---

## 0. The target in one sentence

A visitor should be able to answer, without talking to anyone:

> Is this for me? Does it work? What exactly do I get? What does it cost? What happens next?

Today the site answers the first question well, the second weakly, and the last three barely at all.

---

## 1. Current state vs. what is missing

| Area | Today | Gap |
|---|---|---|
| Offer | 6 service topics | No named, priced, scoped programme |
| Proof | 6 text quotes, one disclaimer undercuts them, duplicate name | No photos, case-study pages, video, Google rating, press |
| Product detail | "Personalised", "more than a diet chart" | No sample plan, inclusions, support hours, languages |
| Pricing | None | Visitor cannot self-qualify |
| Middle of funnel | Nothing between homepage and booking | No condition pages, recipes, FAQ, founder story, newsletter |
| Booking | Calendly embed | No agenda, promise, intake or response-time expectation |
| Trust | Credential logos | No third-party proof, no legal pages |
| Technical | One static page | No indexable pages beyond `/`; no per-page SEO |

---

## 2. Decisions only Mansi can make (blockers)

- [ ] **D-01 Offer architecture.** Three packages: Kickstart (1 month), Transform (3 months), Clinical (6 months). Confirm names, durations, inclusions.
- [ ] **D-02 Pricing.** Price per package, whether instalments are allowed, GST registration status, invoice policy.
- [ ] **D-03 Priority conditions.** Pick six for launch: weight management, PCOS, thyroid, gut, pregnancy, sports.
- [ ] **D-04 Proof assets.** Which clients will give written consent for name, photo, numbers and video; what can be anonymised.
- [ ] **D-05 Policies.** Reschedule, revision, refund/cancellation, privacy, medical disclaimer.
- [ ] **D-06 Delivery model.** Online only or clinic; hours; response time; languages (English/Hindi/Punjabi).
- [ ] **D-07 Payment.** Whether to add a deposit/payment link now or stay call-first.
- [ ] **D-08 Content owner.** Who writes and approves the founder story, condition pages, recipes and FAQ.

---

## 3. Phase 0 — conversion fixes (no new photography needed)

- [ ] **P0-01 Trust strip under the hero CTA.** Google rating + count (only if real), "Fortis-trained · 8+ years · 1,500+ clients", "4 slots this month". *Why:* both competitors put proof above the fold. *Where:* `Hero.tsx`.
- [ ] **P0-02 Hero secondary CTA and a sourced result chip.** "See programmes & pricing" alongside "Book a free 30-min call"; one chip such as "−9 kg · 14 weeks · cyclist" if consent exists. *Why:* Palak/Nmami use specific numbers; the hero currently asks for a booking with no next step for the unsure. *Where:* `Hero.tsx`.
- [ ] **P0-03 Programme and pricing section.** Three named tiers, durations, inclusions, "most clients choose 3 months", GST note, one-time/no auto-renewal, CTA. *Why:* Palak publishes ₹10k–₹99k/month; Nmami ₹10,620–₹35,400/month. Price is a filter and a trust signal. *Where:* new `Pricing.tsx`, between `Included` and `Booking`.
- [ ] **P0-04 Booking promise and intake.** Rewrite as "what happens on your free 30 minutes": agenda, what you leave with, bring recent reports, response within one working day, short intake before the calendar. *Why:* Nmami's booking page promises a call, a sample plan, an honest fit check and no pressure. *Where:* `Booking.tsx`.
- [ ] **P0-05 FAQ section.** Fourteen questions covering roti/rice, family meals, vegetarian/Jain, travel, supplements, PCOS/thyroid/diabetes and doctors, price/GST, programme length, results timeline, aftercare, privacy, rescheduling. Add `FAQPage` JSON-LD. *Why:* both competitors have detailed FAQs; these are the real objections. *Where:* new `FAQ.tsx` before `Booking`.
- [ ] **P0-06 Legal pages.** Privacy, terms, refund/cancellation, medical disclaimer; link in footer. *Why:* both competitors have them; a health practice collecting WhatsApp/form data needs them. *Where:* new routes + `Footer.tsx`.
- [ ] **P0-07 Fix the two story leaks.** Replace "Feedback shared during Mansi's earlier professional work" with the true, stronger frame; differentiate the duplicate Nishat Lakhani story; add outcome tags, city/occupation and "Guided by Mansi Chadha". *Why:* the current disclaimer reads as "not my clients"; the duplicate looks recycled. *Where:* `Stories.tsx`.
- [ ] **P0-08 Comparison table.** NutriAliment vs a generic diet chart vs a diet app: bloodwork, 1:1, revisions, WhatsApp, supplements, follow-ups, price. *Why:* answers "why not a ₹500 chart?" without a call. *Where:* near pricing.
- [ ] **P0-09 "Who this is for / not for."** A short honest band: not for crash diets, pill-only shortcuts or people who want someone else to cook. *Why:* disqualification increases trust; both competitors frame themselves against quick fixes. *Where:* near pricing.
- [ ] **P0-10 Navigation and footer.** Add Programmes, Pricing, Results, FAQ; footer adds legal links, hours, languages and clinic/online note. *Why:* pricing and FAQ are currently unreachable; legal links are absent. *Where:* `Navbar.tsx`, `Footer.tsx`.
- [ ] **P0-11 Sticky mobile CTA.** Bottom bar with "Book a free call" and WhatsApp; hide on desktop; respect safe areas. *Why:* mobile visitors currently have only the floating bubble. *Where:* new `StickyCTA.tsx` in `App.tsx`.
- [ ] **P0-12 Contact form UX.** Add validation messages, a loading/success state, a mailto fallback and a honeypot; do not lose the message if WhatsApp fails. *Why:* the form silently opens WhatsApp with no feedback. *Where:* `Contact.tsx`.
- [ ] **P0-13 Analytics and schema.** Cookieless analytics (Cloudflare Web Analytics or Plausible); events for CTA clicks, WhatsApp, Calendly, FAQ opens, pricing views. Add `Person`, `Service`/`Offer`, `FAQPage`, `BreadcrumbList`; do not add self-serving `Review` schema. *Why:* you cannot improve the funnel without baseline data. *Where:* `main.tsx`, `lib/analytics.ts`, page heads.

---

## 4. Phase 1 — proof and product (needs assets)

- [ ] **P1-01 Three case-study pages.** Template: name, occupation • city, outcome headline, starting point, what changed, timeline with numbers, four result bullets, client quote, photo/video, "Guided by Mansi Chadha". *Why:* Palak has 17 story pages; each is a shareable WhatsApp sales asset. *Where:* `/stories/[slug]`.
- [ ] **P1-02 Stories hub.** Cards with photos and outcome tags, filters by weight/PCOS/gut/sports/pregnancy. *Why:* browsable proof and long-tail SEO. *Where:* `/stories`.
- [ ] **P1-03 Founder story.** Origin (why nutrition), philosophy, what Mansi eats, languages, clinic/online, credentials with verification links. *Why:* both competitors have founder pages; the current About is a dictionary definition. *Where:* `/about` or a homepage section.
- [ ] **P1-04 Founder video.** 60–90 seconds, phone-shot, captioned, poster image; embed on About and link from the hero. *Why:* face + voice is the fastest trust builder for a personal practice. *Where:* `/about`, hero secondary link.
- [ ] **P1-05 Google reviews.** Claim/optimise the Google Business Profile, request reviews from recent clients, publish rating + count + link; optional lightweight widget. *Why:* Nmami leads with 4.9 Google; third-party proof beats self-praise. *Where:* trust strip + booking section.
- [ ] **P1-06 Six condition pages.** Weight management, PCOS, thyroid, gut, pregnancy, sports. Each: H1, who it is for/not, what generic advice gets wrong, method, inclusions, sample day, timeline, client story, 3–5 FAQs, CTA. *Why:* Palak has 18, Nmami 9; these pages capture "PCOS diet plan" and similar intent. *Where:* `/programmes/[condition]`.
- [ ] **P1-07 Twelve recipes.** Macro-tagged, calorie-counted, "Mansi's note", filters, `Recipe` schema. *Why:* Nmami's 500+ recipe library proves the food-first promise and earns organic traffic. *Where:* `/recipes`, `/recipes/[slug]`.
- [ ] **P1-08 "Inside the programme" artifacts.** Redacted plan page, WhatsApp check-in, grocery list, restaurant/travel card, annotated lab report. *Why:* Palak sells voice notes for the cook, parties and vacations; artifacts prove the work. *Where:* upgrade `Included.tsx`.
- [ ] **P1-09 Results/aggregate stats.** Only with real data: average change, typical programme length, percentage reaching goal, number of clients. *Why:* Nmami's −7 kg / 16 weeks / 92% sets a concrete expectation. *Where:* results section.
- [ ] **P1-10 Collaborators.** Only if real: GP, gynaecologist, dermatologist, trainer; page + a coordinated-care tier. *Why:* Palak's collaborator network enables a ₹99k/month premium programme. *Where:* `/collaborators` (later).
- [ ] **P1-11 Press, awards, client video/voice.** Only real assets; logos with links; 2–3 client videos or voice notes with captions. *Why:* both competitors use media proof; Palak's "Watch the Journey" is a strong pattern. *Where:* press bar, stories.
- [ ] **P1-12 Image and consent kit.** Shoot list for founder, consulting, food, kitchen, clinic, clients; written consent for every photo/result. *Why:* case studies need faces, not stock. *Where:* `public/assets/`.

---

## 5. Phase 2 — growth

- [ ] **P2-01 NRI/global programme.** Indian food abroad, local/seasonal produce, batch cooking, 10–15 minute recipes, time zones, higher price. *Why:* Palak's Global programme is a proven, underserved, higher-paying segment.
- [ ] **P2-02 Corporate nutrition.** Workshops, employee programmes, talks; B2B page. *Why:* Nmami has a corporate category; Mansi's client base already includes corporate professionals.
- [ ] **P2-03 Lead magnet.** "7-day Indian meal reset" PDF delivered via WhatsApp/email; capture leads who are not ready to book. *Why:* there is currently no middle-of-funnel action.
- [ ] **P2-04 Newsletter.** Monthly "Mansi's table": one recipe, one client story, one tip; Buttondown/MailerLite. *Why:* both competitors capture emails; Instagram is rented land.
- [ ] **P2-05 "Which plan fits me?" quiz.** Five questions → recommended tier → prefilled WhatsApp. *Why:* self-selection reduces call friction.
- [ ] **P2-06 Deposit/payment link.** Razorpay/Stripe payment link, GST invoice, clear refund policy. *Why:* Palak and Nmami sell without a call; a deposit captures the decided buyer.
- [ ] **P2-07 Blog.** Three to five articles first, then monthly; internal links to condition pages and pricing. *Why:* Palak and Nmami both use content for organic acquisition.
- [ ] **P2-08 Referral programme.** Simple "refer a friend" offer with tracking. *Why:* nutrition is a word-of-mouth category.
- [ ] **P2-09 Maintenance plan.** A low-touch monthly option after the main programme. *Why:* Nmami's FAQ answers "what happens after"; it increases lifetime value.
- [ ] **P2-10 Social repurposing.** Turn the founder video, case studies and recipes into Reels/Shorts; embed selectively. *Why:* compounds the same assets.

---

## 6. Technical foundation

- [ ] **T-01 Multi-page architecture.** Keep `/` as the hub. Add static pages for programmes, stories, recipes and legal. Recommended: Vite MPA (one HTML entry per page) for reliable static SEO on Cloudflare Pages; alternative: React Router + prerender. Do not rebuild the stack.
- [ ] **T-02 Per-page SEO.** Unique title, description, canonical, OG/Twitter image, robots directive for every page.
- [ ] **T-03 Sitemap and robots.** Update `public/sitemap.xml` with every URL and `lastmod`; keep `robots.txt` clean.
- [ ] **T-04 Structured data.** `Person`, `Organization`/`HealthAndBeautyBusiness`, `Service`/`Offer`, `FAQPage`, `BreadcrumbList`, `Recipe`, `Article`; no self-serving `Review` markup.
- [ ] **T-05 Performance.** AVIF/WebP with `srcset`, lazy loading below the fold, preload the hero, defer Calendly, code-split pages, subset fonts. Target LCP < 2.5 s, CLS < 0.1, INP < 200 ms on mobile.
- [ ] **T-06 Accessibility.** WCAG AA contrast, keyboard support, `aria-expanded` on accordions/menus, visible focus, reduced-motion fallbacks, captions on video.
- [ ] **T-07 Security headers.** CSP allowing Calendly/fonts/analytics, HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` in `public/_headers`.
- [ ] **T-08 Forms.** Client-side validation, clear errors, success state, honeypot, fallback channel; test with WhatsApp unavailable.
- [ ] **T-09 Calendly.** Event types per package, intake questions, buffers, reminders, compact mobile height, fallback link.
- [ ] **T-10 WhatsApp Business.** Complete profile, catalogue, quick replies, labels, away message, hours.
- [ ] **T-11 Image pipeline.** Consistent naming, alt text, compression, dimensions, consent records.
- [ ] **T-12 Analytics and consent.** Cookieless analytics where possible; consent banner only if cookies are used; document data flows in the privacy policy.
- [ ] **T-13 Deployment.** Cloudflare Pages build, custom domain, SSL, preview deploys, `_redirects` for any changed URLs.
- [ ] **T-14 Testing.** Chrome/Safari/Firefox, iOS/Android, 375/768/1366/1920, keyboard-only, screen reader, Lighthouse, link checker.

---

## 7. Legal and compliance

- [ ] **L-01 Privacy policy.** What is collected via forms/WhatsApp/analytics, why, retention, contact.
- [ ] **L-02 Terms of service.** Scope of service, client responsibilities, payment, intellectual property.
- [ ] **L-03 Refund/cancellation/reschedule policy.** Must match what is actually offered.
- [ ] **L-04 Medical disclaimer.** Not a substitute for medical advice; individual results vary.
- [ ] **L-05 Testimonial/photo consent.** Written, specific, revocable; keep on file.
- [ ] **L-06 GST and invoicing.** Only claim registration if true; state whether prices include GST.
- [ ] **L-07 Claims review.** No "guaranteed", "cure" or medication-cessation claims without "under medical supervision" and substantiation.

---

## 8. Measurement

- [ ] **M-01 Baseline.** Record current traffic, CTA clicks, WhatsApp clicks, Calendly bookings, show rate, close rate, average package value.
- [ ] **M-02 Event tracking.** `cta_book_click`, `whatsapp_click`, `pricing_view`, `faq_open`, `case_study_view`, `calendly_booked`, `form_submit`.
- [ ] **M-03 Dashboard.** One simple weekly view: visits → programme views → pricing views → CTA clicks → calls → clients.
- [ ] **M-04 Heatmaps.** Microsoft Clarity or similar; review monthly.
- [ ] **M-05 A/B tests.** Hero CTA copy, trust strip, price anchor, FAQ placement; only after enough traffic.
- [ ] **M-06 Review cadence.** Monthly content/proof review; quarterly offer and pricing review.

---

## 9. Page-by-page blueprint

### Homepage (`/`)

1. Hero: eyebrow, H1, subtext, primary CTA "Book a free 30-min call", secondary "See programmes & pricing", trust strip, portrait, credentials card.
2. Where we help: six condition cards linking to pages, not directly to WhatsApp.
3. Process: five steps with what the client gets at each stage.
4. Inside the programme: artifacts and inclusions (cook notes, travel, parties, support hours).
5. Results: three case-study cards + link to all stories.
6. Pricing: three tiers, comparison table, who it is for/not.
7. Why Mansi / founder: short story, video, credentials, logos.
8. FAQ: eight on the homepage, full list on `/faq`.
9. Booking: promise, intake, calendar, WhatsApp fallback.
10. Contact.
11. Footer: programmes, pricing, results, about, FAQ, recipes, contact, legal, hours, languages.

### New pages

- `/programmes` — hub with six condition cards.
- `/programmes/weight-management`, `/pcos`, `/thyroid`, `/gut`, `/pregnancy`, `/sports` — condition pages.
- `/pricing` — packages, inclusions, comparison, FAQ.
- `/stories` and `/stories/[slug]` — hub and case studies.
- `/about` — founder story, video, credentials.
- `/faq` — full FAQ.
- `/recipes` and `/recipes/[slug]` — recipe library.
- `/contact` — form, WhatsApp, email, hours.
- `/legal/privacy`, `/legal/terms`, `/legal/refund`, `/legal/disclaimer`.
- `/nri`, `/corporate` — Phase 2.

### Navigation

- Desktop: Where we help · Programmes · Results · About · FAQ · Contact + "Book a free call".
- Mobile: same in a drawer + WhatsApp.
- Footer: the same links plus Pricing, Recipes, legal, hours and languages.

### SEO title patterns

- Home: `NutriAliment by Mansi | Clinical & Sports Nutritionist in Delhi`
- Condition: `PCOS Nutritionist in Delhi | Personalised PCOS Diet Plan — NutriAliment`
- Case study: `[Name]'s Story: [Outcome] | NutriAliment`
- Pricing: `Nutrition Programme Pricing | NutriAliment by Mansi`
- FAQ: `FAQs | NutriAliment by Mansi`

---

## 10. Asset checklist

- [ ] **A-01 Photos.** Founder portrait (have), consulting, food, kitchen, clinic, clients (consent), video stills.
- [ ] **A-02 Video.** 60–90 second founder video, 2–3 client clips, recipe reels.
- [ ] **A-03 Documents.** Redacted plan page, lab report, grocery list, travel card, recipe PDF.
- [ ] **A-04 Data.** Prices, GST status, Google rating/count, client outcomes, consents, hours, languages, address.
- [ ] **A-05 Copy.** Founder story, three case studies, six condition pages, twelve recipes, fourteen FAQs, pricing, policies.

---

## 11. Definition of done

- [ ] A first-time visitor can tell who Mansi is, who the programme is for, what it costs and what happens next within two scrolls.
- [ ] Every page has one primary CTA and links to pricing/booking.
- [ ] Every page has unique title, description, canonical, OG image and schema.
- [ ] Mobile: no horizontal scroll, sticky CTA, 44px tap targets, readable pricing.
- [ ] Forms, WhatsApp links and Calendly work on iOS/Android; fallbacks exist.
- [ ] Legal pages linked; consent records stored.
- [ ] Lighthouse mobile: Performance 85+, Accessibility 95+, SEO 100, Best Practices 95+ (Calendly lazy-loaded).
- [ ] Analytics events verified; sitemap submitted to Google Search Console.
- [ ] No console errors; no broken links; reduced-motion mode works.
- [ ] All published proof is real and consented.

---

## 12. Do not do

- Do not rebuild in another framework.
- Do not invent press, awards, reviews, member counts or results.
- Do not launch 500 recipes; twelve excellent ones beat a thin library.
- Do not add a 120-dietitian team page; it contradicts "one-to-one with Mansi".
- Do not add a client portal or app.
- Do not hide pricing.
- Do not use stock photos as clients.
- Do not guarantee outcomes or imply medication can be stopped without supervision.
- Do not add heavy scroll animation to pricing, FAQ or booking.
- Do not add more than three packages at launch.

---

## 13. Recommended sequence

1. **Phase 0** — pricing, booking promise, FAQ, legal, trust strip, story fixes, nav/footer, mobile CTA, analytics. This can ship without waiting for photos.
2. **Phase 1** — three case studies, founder video, Google reviews, six condition pages, twelve recipes, inside-the-programme artifacts.
3. **Phase 2** — NRI, corporate, lead magnet, newsletter, quiz, payments, blog, referral, maintenance.
4. **Ongoing** — monthly review of proof, content and conversion; quarterly offer review.
