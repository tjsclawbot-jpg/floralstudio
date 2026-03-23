# Petal & Glass - Workshop Ticketing Platform

A modern, elegant ticketing website for floral arrangement workshops paired with natural wine tastings in Washington, DC.

## Overview

**Petal & Glass** combines the art of floral design with curated natural wine pairings. This Next.js application enables guests to:

- Browse upcoming workshop dates and times
- Learn about natural wine pairings
- Add workshops to cart with intuitive quantity management
- Enjoy group discounts (15% off for full 12-person buyout)
- Proceed through checkout (prototype ready for payment integration)

## Features

✨ **Workshop Management**
- Three scheduled workshops per week (Thu evening, Sat afternoon, Sun afternoon)
- Individual pricing ($75–$85)
- Real-time capacity display (max 12 per workshop)

🍷 **Wine Pairings**
- Curated selections from **Plant Wine** (DC natural wine importer)
- Pairing descriptions for each wine type
- Educational content on natural wine & floral design

🛒 **Smart Cart**
- Add/remove workshops with one click
- Adjust quantities inline
- Automatic group discount calculation
- Mobile-responsive floating cart

🎨 **Design**
- Clean, modern aesthetic using Tailwind CSS
- Premium color palette (forest green, terracotta, tan)
- Instagram-optimized imagery
- Responsive mobile-first layout

## Tech Stack

- **Framework:** Next.js 15+ (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **State Management:** React hooks (useState)
- **Deployment Ready:** Vercel-optimized

## Local Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` to see the app.

### Project Structure

```
petal-and-glass/
├── app/
│   ├── layout.tsx          # Root layout with header/footer
│   ├── page.tsx            # Home page with workshops & cart
│   ├── api/                # Future API routes (payment, etc.)
│   └── globals.css         # Global styles
├── lib/
│   └── data.ts             # Workshop, wine, and business data
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

## Data Configuration

All workshop details, pricing, wine pairings, and business info are stored in `lib/data.ts`:

```typescript
// Example: Add new workshop
WORKSHOPS.push({
  id: 'new-id',
  date: '2025-03-20',
  dayName: 'Friday',
  time: '6:00 PM - 8:00 PM',
  title: 'Special Event',
  description: '...',
  price: 85,
  capacity: 12,
  image: 'https://...',
})
```

## Cart & Pricing Logic

- **Standard:** Full price per ticket
- **Group Discount:** 15% off when all 12 spots reserved for a single workshop
- Discount auto-applies; checkout displays savings

## Deployment

### Vercel (Recommended)

1. Push repo to GitHub
2. Connect GitHub repo to Vercel
3. Deploy with one click

```bash
vercel
```

### Manual Build

```bash
npm run build
npm run start
```

## Plant Wine Partnership

**Placeholder Pairings:** The wine selections are proof-of-concept. Replace with actual wines from Plant Wine:

1. Contact: hello@plantwinedc.com
2. Update `lib/data.ts` WINE_PAIRINGS array
3. Add actual wine producer names and descriptions

## Next Steps for Tj

- [ ] Connect actual payment processor (Stripe, Square)
- [ ] Integrate email confirmations
- [ ] Add photo gallery from past workshops
- [ ] Create instructor bios
- [ ] Set up CMS for easy event management
- [ ] Add reviews/testimonials section
- [ ] Implement email waitlist for sold-out classes

## Contact

**Petal & Glass**
- Location: Workhorse Art Studio, 320 3rd St NE, Washington DC
- For Plant Wine partnership: hello@plantwinedc.com

---

Built with ❤️ for the DC creative community.
