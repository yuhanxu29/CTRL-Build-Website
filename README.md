# CTRL Build website

Live at https://ctrlbuild.vercel.app

Site for CTRL Build, the one-day commerce hackathon hosted by RCEO, RCIG and RCVC at Rotman Commerce (Toronto, February 2027).

Built with Next.js (App Router), React and TypeScript. Tailwind CSS is installed for new work.

- `app/page.tsx` - the page; club links and Instagram handles are set here
- `app/layout.tsx` - title, description, link-preview tags, fonts
- `app/globals.css` - all styles for the page (colour tokens on `.cb` near the top), plus the Tailwind theme
- `components/CtrlBuild.tsx` - the whole page: content, state and the scroll-driven effects
- `components/sound.ts` - the sound effects, synthesised in the browser (no audio files)
- `public/` - club logos, favicon, link-preview image

## Run it locally

```
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes a production build.

## Deploy

This repo is connected to the Vercel project `ctrl-build`. Every push to `main` deploys to production; every other branch gets its own preview link. `vercel.json` tells Vercel this is a Next.js app.

## How the page works

- One continuous backdrop: its colour changes with scroll and the sections fade into each other. Outlined keycaps drift behind everything.
- Ctrl+B (or the big logo) steps to the next section; from the very bottom it returns to the top. The logo in the menu bar always goes to the top.
- Visitors with "reduce motion" turned on get a static page with normal coloured sections.
- Any key pressed while no text box is focused pops up as a keycap at the pointer. Typing a run of keys lays them out in a row.
- Sound is on by default and quiet: a low key press on clicks and key presses, a soft knock when hero keys collide, and small sounds for the challenge cards. The "Sound on" button in the menu bar turns it off and the choice is remembered.

## Notes on the code

- `components/CtrlBuild.tsx` was ported from the design canvas. Its effect code drives the DOM directly inside one animation loop, so that file opts out of type-checking (`// @ts-nocheck`). Everything else is type-checked.
- The page styles are hand-written CSS, not Tailwind classes. Tailwind is loaded without its base reset so those styles render exactly as designed.

## Before launch

- "Get notified" and "Send us this receipt" open the visitor's email app. There is no sign-up form or mailing list behind them yet.
- The date reads February 2027 and the prizes say they are announced in January. Change both in `components/CtrlBuild.tsx` if the event moves to March.
- Paste the Google Form link into `NOTIFY_URL` in `app/page.tsx`. Every "Get notified" button uses it; until then they open an email.
- Replace placeholders: the Instagram post tiles, the RCIG and RCVC Instagram handles and the RCVC link (`app/page.tsx`), sample briefs, prize amounts.
- If the site moves to a paid domain, update `SITE` in `app/layout.tsx`.

## Past events and sponsors

The section after Organizers shows event photos on a curved monitor above a keyboard of sponsor logos.

- Photos live in `public/events/` and logos in `public/sponsors/`.
- The lists are `this.PH` (photos) and `this.SP` (sponsors: name, logo, link, club, key width, keyboard key) near the top of `components/CtrlBuild.tsx`. `this.KBROWS` sets which sponsor sits on which key.
- A sponsor with an empty link shows "No site on file yet" on its card.

