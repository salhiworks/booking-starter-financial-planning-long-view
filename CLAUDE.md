# Financial Planning "Long View" Starter: project rules

A one-page booking website, shipped as **Farrow Hill Planning**, a fictional planning practice on Dublin Street, Edinburgh (Europe/London, GBP, en-GB), for the owner to make their own. Its identity lives in `src/site.config.ts`; `CUSTOMIZE.md` is the prompt that personalizes it. Built around **@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`). The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md`: the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md`: the full contract. It wins on technical points.
- `DESIGN.md`: the visual system. `PHOTOS.md`: where the pictures come from and their terms.

## The Live Demo layer: leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace: edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser: the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received: we'll check the calendar and confirm the time shortly.",
  confirmed → "… is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'`: never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Prices are formatted by the engine in `business.currency` / `business.locale` (through `src/lib/services.ts`).
  Never hard-code a currency symbol or a locale. A newly connected database starts at USD / en-US.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What a booking is here, and what the engine does not do

**One booking is one meeting for one household, in person or by video, with one planner.** It is a request until the owner confirms it (`autoConfirm: false` in the preset); the owner may switch to instant confirmation in the dashboard, and every sentence on the page follows the setting.

- The page gives no financial advice, no figures about growth or returns, no projections and no credentials. It does not say that the business is regulated, authorised or independent: add your firm’s own regulatory details before you open (dashboard → Website → Footer).
- **Before you open: add your firm’s own regulatory details.** In most countries a financial planning business must show its status and registered details on its website. Write yours in the dashboard under Website → Footer → Your regulatory details. Until you do, nothing is shown there. Have the wording checked by whoever does your compliance.
- “Nobody pays us for what we say in it” and “We don’t sell products and we don’t take commission” are true for the sample business only. Change both if you are paid in any other way.
- The list of what you don’t do is a promise. Keep only the lines that are true for you.
- The note in the booking window asks people to leave out account numbers, balances and other private figures. Keep that sentence.
- Meeting by video is arranged by hand: the visitor writes it in the note and you send a link. The website does not make video calls.
- Sample facts to check: the free first conversation, paying after the meeting, one fee for a household, the plan on two pages, the stairs, and the tea.

Never fake a feature the engine does not have. A new booking feature needs a new engine version, never custom database code or browser-side logic:

- advice, calculators, projections or product comparisons
- choosing between planners
- payment online, packages or subscriptions
- uploading documents or a client area
- video calls, rescheduling online or reminders by text
- online payments, deposits, invoices or gift cards
- client accounts, uploads, text messages or automatic reminders beyond the engine's own emails
- recurring bookings and packages

**Personal details.** The form asks for a name, an email, a phone number (optional) and an optional note. Never add a field for sensitive details, card numbers or uploads.

## Where things live

| What | Where |
|---|---|
| Engine instance | `src/lib/engine.ts` |
| Sample services, hours, policies (also the dashboard's starter set) | `src/lib/preset.ts` |
| What the owner can edit | `src/content/site.ts` (sections: Brand, First screen, The line of years, How you are paid, How it goes, Meetings and fees, What to bring, What you don’t do, Questions, Booking, Visit, Footer, Search engines) |
| The booking window's words, service groups and shape | `src/content/words.ts` |
| Content store, brand colour → CSS variables, its readable tones | `src/lib/content.ts`, `src/lib/accent.ts`, `src/content/palette.ts` |
| Prices, lengths, "Good for:", grouping by name | `src/lib/services.ts` |
| Design tokens (page and booking window) | `src/styles/tokens.css` |
| Page styles / booking styles | `src/styles/base.css`, `site.css` / `booking.css` (it owns `.sheet .rail .parts .part .pick .time .summary .step-title .button .link-button .icon-button .field .notice .done`; the page uses other names) |
| Header: the name, the section links, Book and the phone menu | `src/components/Header.tsx` |
| First screen: the question, the hill, the introduction and Book with length and price | `src/components/Hero.tsx` (`#top`) |
| The line of years inside the first screen: the drawing, the flag, the handle, Sooner and Later | `src/components/YearLine.tsx` |
| How you are paid, in two sentences | `src/components/Paid.tsx` |
| The road in four hills, each name along its crest | `src/components/Meetings.tsx` (`#meetings`) |
| Every meeting with a line as long as the meeting, its fee and Book | `src/components/Fees.tsx` (`#fees`) |
| The kitchen table with pen loops and notes | `src/components/Bring.tsx` (`#bring`) |
| What you don’t do, crossed out | `src/components/Dont.tsx` |
| Questions and answers beside the wall with the boots | `src/components/Questions.tsx` (`#questions`) |
| The closing section: what the visitor stopped at, drawn large, and Book | `src/components/Book.tsx` (`#book`) |
| The window seat, the address, the way in and the week’s hours | `src/components/Visit.tsx` (`#visit`) |
| The name, the links again, your regulatory details, owner login | `src/components/Footer.tsx` |
| Booking window (a modal `<dialog>` at `#book`; Back, Esc and ✕ close it) | `src/App.tsx`, `src/components/booking/` |
| Pictures and their variants | `public/photos/`, `src/content/photoVariants.ts` |
| Content baked into `index.html` at build | `vite.config.ts` |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved `src`/`alt`. Never rename or reuse a field id on a live site: add a new id. `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Services, prices, lengths, hours, address, phone and email are not content:** they come from the engine. Never hard-code one in copy or a component, nor a currency symbol or locale.
- **Every Book button** calls `startBooking()` (App): it opens the window, or, while online booking is off, unconfigured or failing, leads to the `#book` section and its contact details.
- **Pictures:** the bundled ones are AI-made illustrations (`PHOTOS.md`). The footer says so for as long as one of them is still shown (`src/components/parts/Disclosure.tsx`): keep that line. Never present one as the real business, its people or its work.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the `prefers-reduced-motion` path, every text and background pair at 4.5:1. The brand colour is owner-editable: use `--accent` with `--on-accent`, and `--accent-ink` / `--accent-light` for small text.
- Never put `rotate`, `translate` or `scale` in the same CSS rule as `transform`: the minifier drops the first.
- The public site stays one page (sections + booking window); no client-side path routes.

### This design

- The page colour is the colour of the sky in the photographs. Change `--paper` only together with the pictures.
- One curve carries the first screen: `src/content/ridge.ts`. The hill photograph is cut along it, the drawing stands on it and the handle slides on it. Never move one without the others.
- The drawing is one file, `src/assets/life.svg` (traced from an AI-generated pen drawing made for this starter), and `src/content/stops.ts` says where each thing stands. To swap one thing, redraw it in the same place with its feet on the line.
- The hill names follow the crests in `src/content/crests.ts`, which were read from the two hill photographs. With your own photograph the names stand under it as four lines.
- The pen loops and the phone planks in `Bring.tsx` belong to the sample table. With your own picture they are left out and the notes become a plain list.
- Mint means “this one”: the flag, the length of a meeting, the chosen day, Book. Do not use it for anything else.
- Emphasis is a pen stroke under a word. No italics, bold headings, capitals, shadows, rounded corners or cards.
- Avoid coins, jars, plants, rising lines, handshakes and skylines.

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5426
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
npm run lint
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11, only with the owner's go-ahead.
