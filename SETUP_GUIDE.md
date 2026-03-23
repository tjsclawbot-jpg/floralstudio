# Petal & Glass Setup Guide

## What's Built ✅

You now have a **fully functional ticketing website** for your floral arrangement + wine pairing workshops. Here's what's included:

### Features

✨ **Workshops**
- 3 classes per week (Thu evening, Sat afternoon, Sun afternoon)
- Individual pricing display ($75–$85)
- Capacity indicators (max 12 per class)
- Beautiful imagery

🛒 **Shopping Cart**
- Add/remove workshops with one click
- Adjust quantities inline
- Real-time pricing calculation
- Floating cart button on mobile

🍷 **Wine Pairings**
- 4 curated natural wine selections
- Pairing descriptions & notes
- Plant Wine partnership section
- Educational content

💰 **Pricing & Discounts**
- Standard per-ticket pricing
- **Automatic 15% group discount** when all 12 spots reserved
- Discount displays in cart with savings amount

🎨 **Design**
- Premium color palette (forest green, terracotta, tan)
- Responsive mobile-first layout
- Instagram-optimized imagery
- Professional, elegant feel

### What's Ready to Go

- ✅ Full Next.js app (built & tested locally)
- ✅ All data in one config file (`lib/data.ts`)
- ✅ Tailwind CSS styling
- ✅ Cart logic with group discounts
- ✅ Mobile responsive
- ✅ README & deployment guide

### What's Not Yet Built

- ❌ Payment processing (Stripe integration)
- ❌ Email confirmations
- ❌ Actual database (currently demo mode)
- ❌ Admin panel for managing workshops

*These are optional for the prototype phase.*

---

## Local Testing (Optional)

Want to see it locally before deploying?

```bash
cd /Users/workbot/.openclaw/workspace/petal-and-glass

# Install dependencies (if not already done)
npm install

# Start dev server
npm run dev

# Visit http://localhost:3000
```

Test the cart functionality:
1. Click **Add to Cart** on any workshop
2. Click the floating cart button
3. Adjust quantities, see discount calculation
4. Try adding 12 of one workshop to see 15% discount apply

---

## Customization

All workshop details, pricing, wines, and copy live in **`lib/data.ts`**. Easy to modify:

### Update Workshop Dates

```typescript
// lib/data.ts, ~line 13
WORKSHOPS: [
  {
    id: 'thurs-evening',
    date: '2025-03-13',  // ← Change this
    // ... rest of workshop
  }
]
```

### Update Wine Pairings

```typescript
// lib/data.ts, ~line 42
WINE_PAIRINGS: [
  {
    name: 'Your Wine Name',
    producer: 'Plant Wine Partner',
    notes: 'Pairs with: ...',
    description: 'Your description'
  }
]
```

### Change Pricing

```typescript
// lib/data.ts, line 38 (in each workshop)
price: 85,  // ← Change this
```

### Update Images

Replace the placeholder image URLs with your own:

```typescript
image: 'https://your-image-url.jpg',
```

---

## Deployment Steps

See **DEPLOYMENT.md** for full instructions, but TL;DR:

1. **Push to GitHub** (create repo, push code)
2. **Connect to Vercel** (click → Deploy)
3. **Share the live URL** with Plant Wine

Takes ~5 minutes total.

---

## For Plant Wine Partnership

### What to Send Them

**Email:** hello@plantwinedc.com

**Message Template:**

```
Hi Plant Wine team,

I've built a prototype for our "Petal & Glass" workshop partnership!

It's a ticketing site showing:
- 3 weekly floral arrangement workshops
- Natural wine pairings
- Group booking options

Check it out here: [YOUR_VERCEL_URL]

Could you review and provide feedback on:
1. Wine pairings - do these vibe with your style?
2. Pricing - does $75-85 feel right for your partner wines?
3. General vibe - does it match the aesthetic you want?

Let me know your thoughts and what changes you'd like to see!

Thanks,
Tj
```

### What They'll Probably Ask For

- Specific wine producer names/links
- Tasting notes (you can provide, or they do)
- Pricing splits (how much goes to you vs. them)
- Booking/fulfillment logistics

---

## After Plant Wine Approves

### Next Phase: Real Bookings

1. **Add payment** (Stripe integration)
2. **Set up email confirmations** (Resend or SendGrid)
3. **Create a real database** (Supabase or Firebase)
4. **Build admin panel** (manage workshops, see bookings)

All of these can be added later — the prototype is perfect for now.

---

## File Structure

```
petal-and-glass/
├── app/
│   ├── page.tsx          ← Main website (workshops, cart, pairings)
│   ├── layout.tsx        ← Header/footer, global structure
│   └── globals.css       ← Styling
├── lib/
│   └── data.ts           ← All your content (edit this!)
├── package.json          ← Dependencies
├── README.md             ← Project overview
└── DEPLOYMENT.md         ← Deploy to Vercel guide
```

**To make changes:** Edit `lib/data.ts`, commit, push. Vercel auto-deploys.

---

## Questions?

- **How do I change dates?** → Edit `lib/data.ts`
- **How do I change images?** → Replace URLs in `lib/data.ts`
- **How do I deploy?** → See DEPLOYMENT.md
- **How do I add payment?** → Come back when you're ready, I'll help build it

---

**You're ready to share this with Plant Wine!** 🎉

Good luck with the partnership. This should give them a solid sense of what you're building.
