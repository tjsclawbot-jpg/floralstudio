export const BUSINESS = {
  name: 'Floral Studio Lab',
  tagline: 'Floral Design Workshops & Natural Wine Pairings',
  description: 'An intimate workshop experience combining the art of floral design with natural wine appreciation. Learn to create stunning arrangements while exploring organic, biodynamic, and naturally fermented wines in our Capitol Hill studio.',
  location: 'Workhorse Art Studio, Capitol Hill',
  address: '320 3rd St NE, Washington DC',
}

export const WORKSHOPS = [
  {
    id: 'thurs-evening',
    date: '2025-03-13',
    dayName: 'Thursday',
    time: '6:00 PM - 8:00 PM',
    title: 'Evening Bloom: Floral Design Workshop with Wine',
    description: 'Join us for an evening workshop of creativity and design. Learn essential floral arrangement techniques while enjoying curated natural wine pairings from Plant Wine.',
    price: 85,
    capacity: 12,
    image: 'https://images.unsplash.com/photo-1567423244102-d1d0a129e492?w=600&h=400&fit=crop',
  },
  {
    id: 'sat-afternoon',
    date: '2025-03-15',
    dayName: 'Saturday',
    time: '2:00 PM - 4:00 PM',
    title: 'Saturday Workshop: Arrangements 101',
    description: 'A comprehensive afternoon workshop covering arrangement fundamentals. Learn color theory, flower conditioning, and design principles in our floral studio lab.',
    price: 75,
    capacity: 12,
    image: 'https://images.unsplash.com/photo-1561928612-5a9d4b5c5d1f?w=600&h=400&fit=crop',
  },
  {
    id: 'sun-afternoon',
    date: '2025-03-16',
    dayName: 'Sunday',
    time: '1:00 PM - 3:00 PM',
    title: 'Seasonal Blooms: Spring Workshop',
    description: 'Celebrate the season with a spring flower workshop. Explore seasonal sourcing, sustainability, and creating arrangements that last in this hands-on lab session.',
    price: 85,
    capacity: 12,
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&h=400&fit=crop',
  },
]

export const WINE_PAIRINGS = [
  {
    name: 'Pét-Nat Rosé',
    producer: 'Ancestral Natural Wines',
    notes: 'Pairs with: Light pink arrangements, garden roses, peonies',
    description: 'Effervescent, delicate, with bright strawberry and mineral notes. Perfect for romantic, soft arrangements.',
    color: 'rose',
  },
  {
    name: 'Orange Wine (Skin-Contact Chardonnay)',
    producer: 'Funky Monk Vineyards',
    notes: 'Pairs with: Deep reds, dahlias, ranunculus, warm tones',
    description: 'Textured, funky, with stone fruit and tea leaf complexity. Complements bold, saturated florals.',
    color: 'orange',
  },
  {
    name: 'Natural Pinot Noir',
    producer: 'Biodynamic Estates Collective',
    notes: 'Pairs with: Mixed seasonal arrangements, wildflowers, greenery-forward designs',
    description: 'Elegant and earthy with cherry and forest floor notes. Works with almost any floral combination.',
    color: 'red',
  },
  {
    name: 'Amphoreus (Orange/Amber)',
    producer: 'Fermentation Lab',
    notes: 'Pairs with: Exotic flowers, succulents, modern arrangements',
    description: 'Wild fermentation, unpredictable and delightful. For adventurous arrangements and bold color combinations.',
    color: 'amber',
  },
]

export const PLANT_WINE_INFO = {
  name: 'Plant Wine',
  tagline: 'Natural Wine Imports for the DC Region',
  description: 'Plant Wine sources organic, biodynamic, and naturally-fermented wines from small producers across Europe. We believe in wine as an expression of place and maker.',
  website: 'www.plantwinedc.com',
  email: 'hello@plantwinedc.com',
  note: 'Partnership opportunity: Limited-edition pairings created exclusively for Petal & Glass workshops.',
}

export const WHAT_INCLUDED = [
  ' hands-on instruction from our instructor',
  'All materials: flowers, tools, vases, greenery',
  'Take-home arrangement (fully wrapped)',
  'Flower care & sourcing guide',
  'Natural wine tasting notes pairing guide',
  'Light finger food & refreshments',
  'Photographer on-site for Instagram-worthy moments (optional)',
]

export const GROUP_DISCOUNT = {
  threshold: 12,
  discount: 0.15,
  label: 'Full Buyout',
  description: 'Reserve all 12 spots for your group and receive 15% off the total.',
}
