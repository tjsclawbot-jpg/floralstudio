# Petal & Glass - Deployment Guide

## Quick Start (Push to GitHub & Deploy to Vercel)

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `petal-and-glass`
3. Select **Public** or **Private** (your choice)
4. Do NOT initialize with README/gitignore (we already have them)

### Step 2: Push Local Code

```bash
cd /Users/workbot/.openclaw/workspace/petal-and-glass

# Add GitHub remote
git remote add origin https://github.com/<YOUR_USERNAME>/petal-and-glass.git

# Rename branch if needed (GitHub defaults to 'main')
git branch -M main

# Push code
git push -u origin main
```

Your repo is now live on GitHub!

### Step 3: Deploy to Vercel

#### Option A: Via Vercel Dashboard (Easiest)

1. Go to [Vercel](https://vercel.com)
2. Sign in with GitHub
3. Click **Add New → Project**
4. Select `petal-and-glass` from your repos
5. Click **Deploy**

That's it! Vercel will automatically:
- Build the Next.js app
- Provide you with a live URL
- Set up automatic deployments on every push

#### Option B: Via Vercel CLI

```bash
cd /Users/workbot/.openclaw/workspace/petal-and-glass

# Install Vercel CLI globally (if not already)
npm i -g vercel

# Deploy
vercel

# Follow the prompts (link to your account, select project name, etc.)
```

### Step 4: Share with Plant Wine

Once deployed, you'll get a URL like:
```
https://petal-and-glass.vercel.app
```

Send this to Plant Wine with:
- **Email:** hello@plantwinedc.com
- **Message:** "Here's a prototype for our Petal & Glass workshop partnership. Please review and provide feedback on the wine pairings, pricing, and overall vibe."

---

## Environment Variables (If Needed)

Create a `.env.local` file for local development or set these in Vercel:

```env
# Not currently needed, but here's the pattern if payment is added:
# NEXT_PUBLIC_STRIPE_KEY=pk_...
# STRIPE_SECRET=sk_...
```

---

## Post-Deployment

### Customize Before Sharing

Before sending to Plant Wine, you may want to:

1. **Update wine pairings** in `lib/data.ts`
   - Add actual wines from Plant Wine
   - Get producer names and descriptions from them

2. **Add real photos**
   - Replace placeholder images in `WORKSHOPS` with actual studio photos
   - Update image URLs in `lib/data.ts`

3. **Adjust dates**
   - Change workshop dates in `WORKSHOPS` array
   - Make sure they're 2 weeks from today

4. **Customize copy**
   - Edit workshop titles, descriptions
   - Update location details
   - Adjust pricing if needed

### Make Changes & Redeploy

After any change:

```bash
# Commit locally
git add .
git commit -m "Update wine pairings"

# Push to GitHub
git push

# Vercel auto-deploys on push — no extra steps needed!
```

---

## Next: Payment Integration

When you're ready to actually take payments:

1. Set up [Stripe](https://stripe.com) account
2. Add Stripe keys to `.env.local` and Vercel
3. Create `/app/api/checkout` endpoint to handle payments
4. Replace "Proceed to Checkout" button with Stripe integration

For now, the prototype is perfect for feedback & partnership discussion.

---

## Troubleshooting

**Build fails on Vercel?**
- Check Vercel logs: Click your project → Deployments → View logs
- Common issue: Missing env vars (check if any are needed)

**Can't push to GitHub?**
- Verify remote: `git remote -v`
- Check you're on the right branch: `git branch`

**Changes not showing on Vercel?**
- Wait 30-60 seconds after pushing (Vercel needs time to build)
- Check Deployments tab to see build status

---

## Support

Questions? Check the README.md or reach out to Tj!
