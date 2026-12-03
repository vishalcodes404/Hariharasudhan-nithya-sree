# K.B. Hariharasudhan & A. Nithya Sree — Wedding Invitation

A single-page luxury traditional South Indian digital wedding invitation built with **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Cinematic 3D Maroon Envelope Opening**: Deep maroon velvet envelope with raised white floral embroidery flaps, glowing antique-gold wax seal, `"Tap to Open Invitation"`, cream deckled-paper reveal (`"With the blessings of our elders"`), `Skip Intro` option, `sessionStorage` remembrance, and a `Replay Envelope` control.
- **Traditional Indian Floral Mandap Hero**: Watercolor-and-gouache courtyard mandap backdrop, swaying hanging rose & jasmine garlands, floating flower petals, and parallax typography.
- **Complete Wedding Story Sections**:
  1. Hero (`THE WEDDING CELEBRATION`)
  2. Family Invitation (Groom's & Bride's Parents)
  3. Meet the Couple (Ornamental cusped-arch portrait frames)
  4. Live Muhurtham Countdown (`14 December 2026, 6:30 AM IST`)
  5. Wedding Events (Reception & Wedding Ceremony with Google Calendar & `.ICS` downloads)
  6. Venue (`Aarav Wedding Hall, Near Amitha School, Nallampalayam, Coimbatore` with Google Maps directions & embedded map)
  7. Wedding Gallery with full-screen Lightbox, keyboard arrows, and mobile touch-swipe navigation
  8. Functional RSVP with configurable WhatsApp integration
  9. Closing blessings & replay control
- **Soothing Traditional Ambient Audio**: Built-in Web Audio classical tanpura & chime ambiance with mute/play toggle.

## Configuration

1. **WhatsApp RSVP Recipient Number**:
   Copy `.env.example` to `.env.local` (or set it in your Vercel project settings):
   ```env
   NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
   ```
   Leave empty to open WhatsApp with the formatted RSVP text so guests can pick a recipient directly.

2. **Couple Photos, Gallery Images & Text**:
   Update `src/config/wedding.ts` and replace files in `public/images/`:
   - `public/images/mandap-hero.jpg`
   - `public/images/groom-portrait.jpg`
   - `public/images/bride-portrait.jpg`
   - `public/images/gallery-1.jpg` through `public/images/gallery-6.jpg`

## Development & Vercel Deployment

```bash
npm install
npm run dev
```

For production verification:
```bash
npm run lint
npm run build
```

Deploy directly to **Vercel** by connecting this repository — no extra build configuration is required.
