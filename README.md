# Financial Planning Booking Website: "Long View" Starter

A finished booking website for a small financial planning practice that charges for its time, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Farrow Hill Planning**, a fictional planning practice on Dublin Street, Edinburgh (Europe/London, GBP, en-GB).

A financial planning website for people who want a plan and not a product. It opens with a question, “What should the money be for?”, over one pen line along the top of a hill. On the line stand the usual answers: a cottage, four pairs of growing boots, a loaded bicycle, a hammock, a bench beside a young tree. A small flag walks along it and names each one. The same pen underlines, circles, crosses out and measures its way through the rest of the page, and nothing on it sounds like a bank.

- **First screen**: the line of years. Drag the flag, press Sooner or Later, or use the arrow keys. What you stop at is written into the note of your booking, and you can change it there.
- **How you are paid**: two sentences, very large, straight after the first screen.
- **The road in four hills**: each name is set along the crest of its own hill, and you read from the bottom, where you are standing.
- **Fees drawn to scale**: each pen line is as long as its meeting. Lengths and prices come from the booking system.
- **What to bring**: a kitchen table from above with a pen loop round each thing, and a list of what you don’t do, crossed out by hand.
- **Booking**: a side window with ruled fields, and your choices on the same mint flag. Every booking begins as a request.
- **Online booking**: One booking is one meeting for one household, in person or by video, with one planner. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: meetings, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** First-light lavender, aubergine ink, one mint flag and a single section of dusk rose. Petrona, light and very large, with Geologica for reading. Low, quiet hills, one kitchen table, one stone wall and one window seat, graded to the page’s own colour, and a pen drawing that stands on the hill.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page gives no financial advice, no figures about growth or returns, no projections and no credentials. It does not say that the business is regulated, authorised or independent: add your firm’s own regulatory details before you open (dashboard → Website → Footer).

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (GBP, en-GB here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| First Conversation | 30 min | 15 min | free |
| Planning Meeting | 90 min | 30 min | £220 |
| Pension & Later Life Meeting | 75 min | 15 min | £190 |
| Family Money Meeting | 75 min | 15 min | £190 |
| Yearly Review | 60 min | 15 min | £150 |

Hours: Monday 09:00–17:00 · Tuesday 09:00–19:00 · Wednesday 09:00–17:00 · Thursday 09:00–17:00 · Friday 09:00–13:00 · Saturday 10:00–14:00. Times every 30 minutes, 24 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5426
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
