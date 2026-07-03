# Fort Lauderdale 13.1 — Five Homepage Design Concepts

**Prepared for:** Josh Stern
**Phase:** 1 — Design / Prototype only (no production code)
**Date:** July 3, 2026
**Source analyzed:** https://www.131fortlauderdale.com/

---

## Part 1 — Current Website Analysis

### What the site contains today

| Item | Current state |
|---|---|
| Event | Fort Lauderdale 13.1 Running Festival |
| Next race date | **November 8, 2026** (homepage) — prior event was Nov 8–9, 2025 |
| Distances | Half Marathon (13.1), Half Marathon Relay, 10K, 5K |
| Start/Finish | Las Olas Blvd & A1A, near Las Olas Oceanside Park (3000 E Las Olas Blvd) |
| Course | Along Las Olas, Harbor Beach neighborhood, and A1A oceanfront |
| Expo / Packet pickup | Downtown Events Center, 416 NE 1st Street (Sat, 8 AM–6 PM) |
| Race-day timeline | 4:30 AM final pickup · 6:15 AM Half start · 7:00 AM 10K start + festival opens |
| Registration | External — RunSignUp (runsignup.com/fortlauderdale131) |
| Results | External — Athlinks (2025 results linked) |
| Photos | Facebook integration |
| Sponsors | Baptist Health (medical partner), Liquid Youth, Visit Lauderdale, Fort Lauderdale Beach BID, Florida Fresh Dairy Farmers |
| Nav | Home, Race, Registration, Results & Photos, Resources, Partners, Volunteer, Contact Us — each with sub-menus |
| Resources | Training, Travel, Parking & Directions, Spectator Info, FAQs |

### UX problems to solve

1. **Buried CTA.** "Register" lives in a nav dropdown and mid-page links; there is no dominant, persistent Register Now action.
2. **Deep nav.** 8 top-level items with sub-menus for a site whose core answer is "what, when, where, how much, sign up."
3. **No at-a-glance essentials.** Date, distances, and location require clicking into subpages.
4. **Dated visual language.** Logo-centric layout, sponsor logos competing with content, no mobile-first hierarchy.
5. **No urgency or emotion.** Nothing communicates the ocean-side experience, the party, or a reason to register *today*.

### Redesign constants (apply to all 5 concepts)

- **Sticky "Register Now"** button (top-right desktop / bottom bar mobile) → RunSignUp external link.
- **Flattened nav (max 6 items):** Races · Schedule · Results & Photos · Get Ready (Resources/FAQ) · Volunteer · Contact. Sponsors live on the homepage + footer.
- All existing content preserved; registration and payment stay on RunSignUp; results stay on Athlinks.
- Pricing shown as **placeholders** until confirmed.
- Mobile-first, fast (static-friendly, no backend features), WCAG AA contrast.

---

## Part 2 — The Five Concepts

---

## Concept 1 — "Sunrise Coastal" (Coastal Modern)

### 1. Creative vision
The race as a Fort Lauderdale sunrise experience. Light, airy, editorial — big ocean photography, soft gradients from pre-dawn navy into sunrise coral, generous white space. Feels like a premium travel + fitness brand (think On Running meets Visit Lauderdale). Speaks to runners *and* visiting families planning a race weekend.

### 2. Color palette
| Role | Color | Hex |
|---|---|---|
| Primary | Deep Ocean Navy | `#0B2545` |
| Accent / CTA | Sunrise Coral | `#FF6B57` |
| Secondary | Sky Aqua | `#4EC5D6` |
| Warm neutral | Sand | `#F4EDE4` |
| Base | Off-white | `#FDFCFA` |

CTA is always Sunrise Coral on navy or white — nothing else on the page uses coral, so the Register button owns the color.

### 3. Typography
- **Headlines:** `Fraunces` (or `Recoleta`) — warm editorial serif, large optical sizes.
- **UI / body:** `Inter` — neutral, highly legible at small sizes.
- Scale: hero 64/40px (desktop/mobile), section titles 36/28px, body 18/16px.

### 4. Homepage wireframe (desktop)
```
┌────────────────────────────────────────────────────────┐
│ logo   Races Schedule Results GetReady Volunteer  [REGISTER NOW] │  ← sticky
├────────────────────────────────────────────────────────┤
│   FULL-BLEED SUNRISE-OVER-A1A PHOTO                    │
│   "Run the Sunrise."                                   │
│   Fort Lauderdale 13.1 · Nov 8, 2026 · Las Olas & A1A  │
│   [ Register Now ]   [ View Races ↓ ]                  │
│   ─ countdown: 128 days · 6:15 AM start ─              │
├────────────────────────────────────────────────────────┤
│  PICK YOUR DISTANCE — 4 cards in a row                 │
│  [13.1] [Relay] [10K] [5K]  each: dist·time·$from·CTA  │
├────────────────────────────────────────────────────────┤
│  THE COURSE — split: map illustration | 3 highlights   │
│  (Las Olas · Harbor Beach · A1A oceanfront)            │
├────────────────────────────────────────────────────────┤
│  RACE WEEKEND — horizontal timeline (Expo Sat → Race   │
│  Sun → Beach Festival)                                 │
├────────────────────────────────────────────────────────┤
│  PHOTO STRIP — 2025 gallery + [Results on Athlinks]    │
├────────────────────────────────────────────────────────┤
│  PLAN YOUR TRIP — Travel / Parking / Spectators / FAQ  │
├────────────────────────────────────────────────────────┤
│  SPONSORS — single quiet row, grayscale→color on hover │
├────────────────────────────────────────────────────────┤
│  FINAL CTA BAND (navy→coral gradient) + footer         │
└────────────────────────────────────────────────────────┘
```

### 5. Hero section concept
Full-viewport photo of runners on A1A at sunrise, dark navy gradient scrim bottom-to-top. Serif headline "Run the Sunrise." with date/location in a slim caps line. Coral Register button + ghost secondary. A live countdown chip anchors urgency without clutter.

### 6. Navigation style
Transparent over hero → solid white with shadow on scroll. Six text links + persistent coral Register pill. Mobile: hamburger opens full-screen navy overlay with oversized links.

### 7. Mobile experience
- Hero crops to portrait photo; countdown collapses to "128 days to go."
- Distance cards become a swipeable snap-scroll carousel.
- **Fixed bottom bar:** `Nov 8, 2026 | Register Now` — always one thumb-tap from RunSignUp.
- Timeline rotates vertical; trip-planning links become accordion.

### 8. Unique selling points
- Emotional "destination race" framing sells the weekend, not just the miles.
- One accent color = unmissable CTA everywhere.
- Editorial serif look stands apart from every template race site in Florida.

### 9. Why it converts
Visitors see date + distances + price-from + Register within the first two screens. The sunrise/ocean imagery answers "why this race?" instantly, and the persistent CTA means the moment of decision is never more than one tap away.

### 10. Component layout (Tailwind-friendly)
```
<Header sticky>            → nav + <RegisterButton variant="pill">
<Hero>                     → bg image, gradient overlay, <Countdown/>, CTAs
<RaceGrid>                 → 4 × <RaceCard distance price startTime href>
<CourseSection>            → <CourseMap/> + <HighlightList/>
<WeekendTimeline>          → 3 × <TimelineStep/>
<GalleryStrip>             → <PhotoScroller/> + <ResultsLink external>
<PlanYourTrip>             → 4 × <InfoTile/> (Travel/Parking/Spectator/FAQ)
<SponsorRow>               → logo list, grayscale filter
<FinalCTA> / <Footer>      → gradient band + <RegisterButton size="xl">
<MobileRegisterBar>        → fixed bottom, md:hidden
```
Responsive notes: `grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-4` for race cards; hero `min-h-[100svh]`; countdown uses `tabular-nums`.

---

## Concept 2 — "Race Mode" (Bold Athletic / Premium Sports Brand)

### 1. Creative vision
Nike/Ironman energy. Dark, cinematic, high-contrast — the site feels like a starting corral at 6 AM. Motion-forward: bold condensed type, diagonal cut sections, subtle video hero. Targets competitive athletes and anyone who wants to feel fast, while cards and copy keep it welcoming for first-timers.

### 2. Color palette
| Role | Color | Hex |
|---|---|---|
| Base | Near-black Navy | `#0A0E1A` |
| Primary accent / CTA | Electric Volt | `#D8FF3E` |
| Secondary accent | Atlantic Cyan | `#19C8FF` |
| Surface | Slate | `#161D2E` |
| Text | White / cool gray | `#FFFFFF` / `#9AA3B5` |

Volt is used *only* for Register and key numbers — a deliberate "highlighter" system.

### 3. Typography
- **Display:** `Archivo Expanded` / condensed pairing (or `Druk`-style alternative) — uppercase, tight tracking for headlines and big stats.
- **Body/UI:** `Inter` or `Space Grotesk`.
- Oversized numerals for date, distances, countdown (96px+ desktop).

### 4. Homepage wireframe (desktop)
```
┌────────────────────────────────────────────────────────┐
│ ☰ RACES SCHEDULE RESULTS          [ REGISTER — volt ]  │
├────────────────────────────────────────────────────────┤
│  LOOPING MUTED VIDEO (runners on A1A, dawn)            │
│  "13.1 MILES OF OCEAN."                                │
│  NOV 8 2026 — FORT LAUDERDALE                          │
│  [ REGISTER NOW ]        ticker: 00:128:14:22 ▸        │
├──────────────── diagonal cut ──────────────────────────┤
│  CHOOSE YOUR RACE — full-width stacked bars            │
│  ▌13.1 HALF        6:15AM   $— ▸                       │
│  ▌RELAY 2×6.55     6:15AM   $— ▸                       │
│  ▌10K              7:00AM   $— ▸                       │
│  ▌5K                        $— ▸   (hover: bar expands)│
├────────────────────────────────────────────────────────┤
│  THE COURSE — dark map w/ cyan route line + elevation  │
│  stat chips: FLAT · FAST · OCEANFRONT                  │
├────────────────────────────────────────────────────────┤
│  RACE WEEKEND — schedule in monospaced "start list"    │
├────────────────────────────────────────────────────────┤
│  2025 RESULTS + PHOTOS — big Athlinks CTA, photo reel  │
├────────────────────────────────────────────────────────┤
│  MARQUEE: REGISTER ▸ REGISTER ▸ REGISTER ▸ (scrolling) │
├────────────────────────────────────────────────────────┤
│  SPONSORS (white knockout logos) · VOLUNTEER · FOOTER  │
└────────────────────────────────────────────────────────┘
```

### 5. Hero section concept
Muted looping video (or Ken-Burns still for performance budget) of the start line at dawn. Massive uppercase headline, volt Register button, and a running countdown ticker styled like a race clock. Scroll cue is a chevron animating downward like a pace arrow.

### 6. Navigation style
Minimal top bar: three links + volt Register button; everything else in a full-screen menu (volt text on black, huge type). Nav bar shrinks on scroll but Register never leaves.

### 7. Mobile experience
- Video replaced by static hero frame (saves data); countdown persists.
- Race bars are naturally mobile — full-width tap targets, no carousel needed.
- Fixed bottom volt Register bar with haptic-feel press state.
- Course map becomes swipeable image with stat chips above the fold.

### 8. Unique selling points
- Instantly signals "serious, well-organized race" — credibility for competitive runners.
- Full-width race bars are the fastest possible path from distance → register.
- The race-clock countdown + marquee create genuine urgency.

### 9. Why it converts
Dark UI makes the single volt CTA physically impossible to miss. Distance selection is one scroll and one tap. Flat/fast/oceanfront stat framing gives PR-hunters a concrete reason to choose this race, while start-time clarity reassures casual runners.

### 10. Component layout (Tailwind-friendly)
```
<Header dark>              → <MenuButton/> + <RegisterButton variant="volt">
<HeroVideo>                → <video muted loop> / poster, <RaceClock/>
<RaceBars>                 → 4 × <RaceBar distance time price>  (hover-expand)
<CourseDark>               → <RouteMap theme="dark"/> + <StatChips/>
<StartList>                → schedule rows, font-mono
<ResultsPromo>             → <AthlinksCTA/> + <PhotoReel/>
<RegisterMarquee>          → CSS marquee, reduced-motion fallback
<SponsorRow theme="dark"> / <Footer>
<MobileRegisterBar volt>
```
Responsive notes: diagonal cuts via `clip-path` with `md:` variants; video only `lg:` and `prefers-reduced-motion` safe; race bars `min-h-[72px]` tap targets.

---

## Concept 3 — "Beach Fest" (Festival Experience / Family Fun)

### 1. Creative vision
It's not just a race — it's a beach party with a start line. Tropical color, playful illustration (palms, waves, medals, beer garden), rounded shapes, confetti moments. Leans into the post-race festival, the 21+ beer wristband, kids doing the 5K, spectators cheering. The concept for maximizing family and casual sign-ups.

### 2. Color palette
| Role | Color | Hex |
|---|---|---|
| Primary | Tropic Teal | `#00A6A6` |
| CTA | Mango | `#FFB01F` |
| Accent 1 | Flamingo Pink | `#FF5D8F` |
| Accent 2 | Palm Green | `#2EC27E` |
| Base | Warm Cream | `#FFF8EE` |

Each distance gets its own color (13.1 teal, Relay pink, 10K green, 5K mango) — used consistently site-wide as a wayfinding system.

### 3. Typography
- **Display:** `Clash Display` or `Poppins` ExtraBold — rounded, friendly, chunky.
- **Body:** `Nunito Sans` — soft and readable.
- Sticker-style labels (pill badges, slight rotation) for "Kids welcome!", "Free beer 21+", "Live music".

### 4. Homepage wireframe (desktop)
```
┌────────────────────────────────────────────────────────┐
│ 🌴 logo   Races Schedule Photos Info Volunteer [Join the Fun!] │
├────────────────────────────────────────────────────────┤
│  ILLUSTRATED BEACH SCENE (waves, palms, runners,       │
│  confetti) — layered parallax                          │
│  "The most fun 13.1 in Florida."                       │
│  Nov 8, 2026 · Las Olas Beach  [ Register Now ]        │
│  sticker badges: 🏅 Big Medals · 🎵 Beach Party · 🍺 21+│
├────────────────────────────────────────────────────────┤
│  PICK YOUR ADVENTURE — 4 color-coded rounded cards     │
│  each with illustration, "perfect for…" line, price    │
├────────────────────────────────────────────────────────┤
│  RACE DAY = PLAY DAY — festival highlights grid        │
│  (post-race festival · medals · music · food · beach)  │
├────────────────────────────────────────────────────────┤
│  WEEKEND SCHEDULE — illustrated ticket-stub timeline   │
├────────────────────────────────────────────────────────┤
│  FAMILY & SPECTATOR CORNER — cheer zones, kids info    │
├────────────────────────────────────────────────────────┤
│  PHOTO WALL — masonry of 2025 smiles + Athlinks link   │
├────────────────────────────────────────────────────────┤
│  "FRIENDS OF THE FEST" sponsors on beach-towel cards   │
├────────────────────────────────────────────────────────┤
│  WAVE-EDGE CTA: "See you at the beach!" [Register]     │
└────────────────────────────────────────────────────────┘
```

### 5. Hero section concept
Custom flat illustration of the Las Olas beachfront with runners of all ages, gentle parallax on wave/palm layers. Rotating sticker badges sell the festival perks. CTA is a big mango pill with a subtle wiggle on first load (once, respecting reduced-motion).

### 6. Navigation style
Cream bar, rounded mango CTA labeled "Join the Fun!" (secondary label "Register" on scroll). Mobile menu slides up like a bottom sheet with emoji-anchored links.

### 7. Mobile experience
- Illustration reflows to vertical composition; badges stack under CTA.
- Adventure cards: horizontal snap-scroll with peek of next card.
- Ticket-stub schedule becomes a vertical tappable list.
- Bottom sheet nav + fixed "Register" FAB (mango, bottom-right).

### 8. Unique selling points
- Only concept that visually sells the *festival* — the actual differentiator vs. other Florida halves.
- Color-per-distance wayfinding makes a 4-race lineup instantly scannable for families.
- Illustration = zero dependence on photo quality, ages well, loads fast.

### 9. Why it converts
Removes intimidation — the #1 barrier for casual participants and families. "Perfect for…" copy on each card lets non-runners self-select in seconds ("5K: walk it, jog it, bring the kids"), and the fun framing turns one registration into group registrations.

### 10. Component layout (Tailwind-friendly)
```
<Header playful>           → <CTAButton label="Join the Fun!">
<HeroIllustrated>          → layered SVGs, <StickerBadges/>, <CTAButton/>
<AdventureCards>           → 4 × <RaceCard color icon audienceLine price>
<FestivalGrid>             → 5 × <PerkTile icon title blurb>
<TicketTimeline>           → <TicketStub/> per event slot
<FamilyCorner>             → <SpectatorInfo/> + <KidsInfo/>
<PhotoWall>                → masonry `columns-2 md:columns-4`
<SponsorTowels>            → <SponsorCard/> grid
<WaveCTA> / <Footer>       → SVG wave divider + <CTAButton size="xl">
<RegisterFAB>              → fixed bottom-right, md:hidden
```
Responsive notes: SVG illustrations with `preserveAspectRatio` crops per breakpoint; card scroller `snap-x snap-mandatory`; all animation behind `motion-safe:`.

---

## Concept 4 — "Las Olas Edition" (Minimal Luxury)

### 1. Creative vision
The boutique-hotel version of a race site. Understated, confident, almost fashion-editorial: huge white space, one stunning photo at a time, hairline rules, muted palette pulled from sand and sea glass. Positions the race as a premium destination event worth flying in for — the concept for attracting travelers and gift-worthy "race-cation" sign-ups.

### 2. Color palette
| Role | Color | Hex |
|---|---|---|
| Base | Ivory | `#FAF7F2` |
| Ink | Espresso Charcoal | `#26221D` |
| Accent / CTA | Deep Sea Teal | `#0F5E68` |
| Whisper | Sea Glass | `#D8E6E1` |
| Metallic touch | Champagne | `#C9AE8C` (medal/award moments only) |

### 3. Typography
- **Display:** `Canela` / `Freight Display` alternative (`Playfair Display` as free fallback) — refined serif, large and light.
- **Body/UI:** `Söhne`-style grotesk (`Figtree` free fallback), generous line-height.
- Small-caps letterspaced labels ("THE COURSE", "THE WEEKEND") as section markers.

### 4. Homepage wireframe (desktop)
```
┌────────────────────────────────────────────────────────┐
│ FORT LAUDERDALE 13.1        Races  Weekend  Info  [Register] │
├────────────────────────────────────────────────────────┤
│                                                        │
│        "Thirteen point one miles.                      │
│              One perfect morning."                     │
│                                                        │
│        November 8, 2026 — Las Olas & A1A               │
│                 [ Register ]                           │
│   ————————— single wide photo: calm ocean dawn ——————— │
├────────────────────────────────────────────────────────┤
│  THE RACES — elegant 4-row table                       │
│  Half Marathon   13.1 mi   6:15 AM    from $—     →    │
│  Relay           2×6.55    6:15 AM    from $—     →    │
│  10K / 5K rows…                                        │
├────────────────────────────────────────────────────────┤
│  THE COURSE — full-bleed photo, minimal route overlay, │
│  one line of copy                                      │
├────────────────────────────────────────────────────────┤
│  THE WEEKEND — 3 columns: Expo · Race · Celebration    │
├────────────────────────────────────────────────────────┤
│  THE DETAILS — slim accordion (Travel/Parking/FAQ/     │
│  Spectators/Volunteer)                                 │
├────────────────────────────────────────────────────────┤
│  MOMENTS — 3 large photos + Results (Athlinks)         │
├────────────────────────────────────────────────────────┤
│  PARTNERS — small caps heading, hairline-boxed logos   │
├────────────────────────────────────────────────────────┤
│  CLOSING: "We'll save you a spot at the start line."   │
│  [ Register ]                     footer, hairline     │
└────────────────────────────────────────────────────────┘
```

### 5. Hero section concept
Type-first: an oversized two-line serif statement on ivory, date/location in letterspaced caps, one teal button — *then* the photo, a wide cinematic crop of calm dawn ocean. Restraint itself becomes the attention-grabber.

### 6. Navigation style
Hairline-underlined text links, wordmark left, quiet solid-teal Register right. On scroll the bar gains a 1px bottom rule only. Mobile: minimal slide-in panel, serif links, no icons.

### 7. Mobile experience
- Headline scales fluidly (`clamp()`); photo moves above the fold's bottom edge.
- Races table becomes stacked hairline cards preserving the table rhythm.
- Accordion-first content keeps pages short and calm.
- Slim fixed bottom bar: date left, `Register →` right, ivory with hairline top.

### 8. Unique selling points
- Zero visual noise → fastest comprehension of the essentials of any concept.
- Premium cue set (serif, space, champagne accents) justifies premium pricing tiers.
- Effortless to keep fast: minimal imagery, no video, tiny CSS surface.

### 9. Why it converts
Every element that isn't "date, distance, register" has been removed, so the decision path is frictionless. The luxury framing raises perceived value — visitors book it the way they book a nice hotel — and calm design builds the trust the brief asks for.

### 10. Component layout (Tailwind-friendly)
```
<Header minimal>           → wordmark + links + <RegisterButton variant="solid-teal">
<HeroStatement>            → <Headline serif/>, <MetaLine/>, <CTA/>, <WidePhoto/>
<RaceTable>                → 4 × <RaceRow name distance time priceFrom href>
<CourseFeature>            → full-bleed <figure> + <RouteOverlay/>
<WeekendColumns>           → 3 × <WeekendColumn/>
<DetailsAccordion>         → 5 × <AccordionItem/>
<MomentsGallery>           → 3 × <Photo/> + <ResultsLink/>
<PartnerStrip> / <ClosingCTA> / <Footer>
<MobileRegisterBar slim>
```
Responsive notes: `max-w-6xl` shell, `text-[clamp(2.25rem,6vw,4.5rem)]` hero; table→cards at `md`; hairlines via `divide-y divide-neutral-200`.

---

## Concept 5 — "Split Times" (Data-Driven Athlete / Strava-Inspired)

### 1. Creative vision
The homepage as a race dashboard. Garmin/Strava DNA: stat tiles, an interactive-feeling course profile, pace calculators framing, live-feeling countdown, tabbed race selector. Speaks the native language of runners who track everything — while the modular tile layout keeps every essential (date, price, schedule, FAQ) one glance away for everyone else.

### 2. Color palette
| Role | Color | Hex |
|---|---|---|
| Base | Cloud White | `#F6F8FA` |
| Panel | Pure White | `#FFFFFF` |
| Primary / data | Atlantic Blue | `#0B66C3` |
| CTA | Sunset Orange | `#FF5A1F` |
| Positive stat | Sea Green | `#0E9F6E` |
| Ink | Graphite | `#1B2430` |

### 3. Typography
- **Headlines & data:** `IBM Plex Sans` + `IBM Plex Mono` for all numbers (splits, times, prices, countdown) — the mono numerals *are* the visual identity.
- **Body:** `IBM Plex Sans` regular.
- Every number tabular; units always shown (mi, ft, AM).

### 4. Homepage wireframe (desktop)
```
┌────────────────────────────────────────────────────────┐
│ logo  Races Schedule Results Resources   [REGISTER NOW]│
├────────────────────────────────────────────────────────┤
│  HERO PANEL (photo right, data left)                   │
│  FORT LAUDERDALE 13.1                                  │
│  ┌─────────┬─────────┬─────────┬─────────┐            │
│  │ NOV 08  │ 6:15 AM │ ~0 ft   │ 4 races │  stat tiles│
│  │ 2026    │ start   │ elev Δ  │ 5K–13.1 │            │
│  └─────────┴─────────┴─────────┴─────────┘            │
│  [ REGISTER NOW ]   countdown: 128d 06h 14m (mono)     │
├────────────────────────────────────────────────────────┤
│  RACE SELECTOR — tabs: [13.1] [Relay] [10K] [5K]       │
│  active tab shows: course line, start time, price $—,  │
│  "who it's for", [Register this race →]                │
├────────────────────────────────────────────────────────┤
│  COURSE PROFILE — flat elevation chart + route map,    │
│  mile markers, aid-station dots                        │
├────────────────────────────────────────────────────────┤
│  RACE WEEKEND — schedule as data table (mono times)    │
├────────────────────────────────────────────────────────┤
│  2025 BY THE NUMBERS — finishers · states · top times  │
│  + [Full results on Athlinks →] + photo strip          │
├────────────────────────────────────────────────────────┤
│  KNOW BEFORE YOU GO — FAQ/parking/travel tile grid     │
├────────────────────────────────────────────────────────┤
│  SPONSORS ROW · VOLUNTEER CTA · FOOTER                 │
└────────────────────────────────────────────────────────┘
```

### 5. Hero section concept
Split panel: right side an action photo, left side the event rendered as four crisp stat tiles over a white panel, orange Register button, mono countdown ticking live. It reads like the event page of a training app — instantly credible to data-driven runners.

### 6. Navigation style
Clean white app-bar, subtle bottom border, orange Register button with keyboard-focus ring. Mobile: bottom-sheet menu; nav stays ultra-shallow because the tile grid *is* the navigation.

### 7. Mobile experience
- Stat tiles form a 2×2 grid directly under the headline — the whole pitch above the fold.
- Race selector tabs become a segmented control; content swaps in place, no page loads.
- Elevation chart scrolls horizontally with pinned mile labels.
- Fixed bottom Register bar showing live price placeholder: `From $— · Register`.

### 8. Unique selling points
- Only concept that surfaces course data (flat! fast! sea level!) — Fort Lauderdale's genuine competitive advantage for PR seekers.
- Tabbed selector lets one screen serve four races without four page visits.
- "2025 by the numbers" social proof converts skeptics ("real race, real field").

### 9. Why it converts
Runners decide with data: date, start time, elevation, price are all visible in the first viewport, in a format they already trust from Strava/Garmin. The per-tab "Register this race →" deep-links the exact RunSignUp distance, cutting a full step out of the funnel.

### 10. Component layout (Tailwind-friendly)
```
<Header app>               → <RegisterButton variant="orange">
<HeroDashboard>            → <StatTileGrid> (4 × <StatTile/>) + <Countdown mono/> + photo
<RaceTabs>                 → <Tabs> + <RacePanel course time price cta/> ×4
<CourseProfile>            → <ElevationChart/> + <RouteMap markers/>
<ScheduleTable>            → rows, font-mono time column
<ByTheNumbers>             → 3 × <BigStat/> + <AthlinksLink/> + <PhotoStrip/>
<KnowBeforeYouGo>          → 6 × <InfoTile/>
<SponsorRow> / <VolunteerCTA> / <Footer>
<MobileRegisterBar price>
```
Responsive notes: tiles `grid-cols-2 lg:grid-cols-4`; tabs ARIA-compliant with `overflow-x-auto`; chart in `overflow-x-auto` wrapper; all numerals `font-mono tabular-nums`.

---

## Part 3 — Side-by-Side Summary

| | 1 · Sunrise Coastal | 2 · Race Mode | 3 · Beach Fest | 4 · Las Olas Edition | 5 · Split Times |
|---|---|---|---|---|---|
| Personality | Warm, editorial, destination | Dark, cinematic, intense | Playful, tropical, illustrated | Quiet, premium, minimal | Crisp, data-first, app-like |
| Best for | Broadest appeal | Competitive athletes | Families & casual | Travelers / premium positioning | Serious runners |
| Risk | Needs great photography | May feel intense to walkers | May feel too casual to PR-chasers | Less "high energy" | Least emotional |
| Imagery need | High (photo) | High (video/photo) | Low (illustration) | Medium (few great photos) | Medium |
| CTA device | Coral pill + bottom bar | Volt bar + marquee | Mango FAB + stickers | Teal button + slim bar | Orange button + price bar |

### Recommendation (for discussion, not a decision)
**Concept 1 (Sunrise Coastal)** offers the best balance across all four audiences, with **Concept 3 (Beach Fest)** as the strongest differentiator if the festival angle is the marketing priority. Concepts can also be blended (e.g., Coastal's hero + Split Times' race tabs).

---

## Next step

Josh selects one concept (or a blend). Only after that decision do we move to Phase 2: production-quality React + Tailwind components for a Next.js or Astro build. **No production code has been generated in this phase.**
