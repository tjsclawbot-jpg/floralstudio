'use client'

import { useState } from 'react'
import { WORKSHOPS, WINE_PAIRINGS, PLANT_WINE_INFO, WHAT_INCLUDED, GROUP_DISCOUNT } from '@/lib/data'

type CartItem = {
  workshopId: string
  quantity: number
  workshopTitle: string
  price: number
}

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [showCart, setShowCart] = useState(false)

  const addToCart = (workshopId: string, price: number, title: string) => {
    const existing = cart.find(item => item.workshopId === workshopId)
    if (existing) {
      setCart(cart.map(item =>
        item.workshopId === workshopId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { workshopId, quantity: 1, workshopTitle: title, price }])
    }
  }

  const removeFromCart = (workshopId: string) => {
    setCart(cart.filter(item => item.workshopId !== workshopId))
  }

  const updateQuantity = (workshopId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(workshopId)
    } else if (quantity > 12) {
      alert('Maximum 12 per workshop')
    } else {
      setCart(cart.map(item =>
        item.workshopId === workshopId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  const calculateTotal = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    
    // Check if this is a full buyout (all 12 spots for one workshop)
    const isFullBuyout = cart.some(item => item.quantity === 12)
    
    if (isFullBuyout && cart.length === 1) {
      return {
        subtotal,
        discount: subtotal * GROUP_DISCOUNT.discount,
        total: subtotal - (subtotal * GROUP_DISCOUNT.discount),
        isGroupDiscount: true,
      }
    }
    
    return {
      subtotal,
      discount: 0,
      total: subtotal,
      isGroupDiscount: false,
    }
  }

  const pricing = calculateTotal()

  return (
    <div className="bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary to-primary/80 text-white py-20">
        <div className="container text-center">
          <h2 className="text-5xl font-bold mb-4">Welcome to Floral Studio Lab</h2>
          <p className="text-xl text-opacity-90 mb-8">
            Intimate floral design workshops paired with curated natural wines
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('workshops')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn btn-secondary"
          >
            Explore Workshops
          </button>
        </div>
      </section>

      {/* Workshops */}
      <section id="workshops" className="container py-16">
        <h3 className="text-4xl font-bold text-primary mb-12 text-center">Upcoming Workshops</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {WORKSHOPS.map(workshop => (
            <div key={workshop.id} className="card overflow-hidden">
              <div className="relative h-48 mb-4 bg-gray-300 rounded-lg overflow-hidden">
                <img
                  src={workshop.image}
                  alt={workshop.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-2xl font-bold mb-2 text-primary">{workshop.dayName}</h4>
              <p className="text-gray-600 text-sm mb-2">{workshop.date}</p>
              <p className="text-sm font-semibold text-secondary mb-3">{workshop.time}</p>
              <h5 className="font-bold text-lg mb-2">{workshop.title}</h5>
              <p className="text-gray-700 text-sm mb-4">{workshop.description}</p>

              <div className="flex justify-between items-center mb-4">
                <span className="price-tag">${workshop.price}</span>
                <span className="text-xs text-gray-500">{workshop.capacity} spots</span>
              </div>

              <button
                onClick={() => addToCart(workshop.id, workshop.price, workshop.title)}
                className="btn btn-primary w-full"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Wine Pairings */}
      <section id="pairings" className="bg-white py-16 my-8">
        <div className="container">
          <h3 className="text-4xl font-bold text-primary mb-4 text-center">Natural Wine Pairings</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Each Floral Studio Lab workshop features a curated selection of natural wines from <strong>Plant Wine</strong>, 
            our partner in DC's natural wine movement.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {WINE_PAIRINGS.map((wine, idx) => (
              <div key={idx} className="border-l-4 border-secondary pl-6 py-4">
                <h4 className="font-bold text-lg mb-1">{wine.name}</h4>
                <p className="text-sm text-gray-500 mb-2">by {wine.producer}</p>
                <p className="text-sm text-gray-700 mb-3">{wine.description}</p>
                <p className="text-xs text-secondary font-semibold">{wine.notes}</p>
              </div>
            ))}
          </div>

          <div className="bg-accent/10 border border-accent rounded-lg p-8 text-center">
            <h4 className="text-2xl font-bold text-secondary mb-3">Meet Our Partner</h4>
            <h5 className="text-xl font-bold mb-2">{PLANT_WINE_INFO.name}</h5>
            <p className="text-gray-700 mb-4 max-w-2xl mx-auto">
              {PLANT_WINE_INFO.description}
            </p>
            <p className="text-sm text-gray-600">
              <a href={`mailto:${PLANT_WINE_INFO.email}`} className="text-secondary font-semibold hover:underline">
                {PLANT_WINE_INFO.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section id="about" className="container py-16">
        <h3 className="text-4xl font-bold text-primary mb-8 text-center">What's Included</h3>
        <div className="max-w-2xl mx-auto">
          <ul className="space-y-4">
            {WHAT_INCLUDED.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="text-secondary font-bold text-lg">✓</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 p-8 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-bold text-lg mb-3 text-blue-900">Group Discount Available</h4>
            <p className="text-blue-800 mb-4">
              Reserve all 12 spots for your group and receive <strong>15% off</strong> the total price.
              Perfect for bridal showers, bachelorette parties, team building, or friend gatherings.
            </p>
            <p className="text-sm text-blue-700">
              Add 12 tickets to cart to automatically apply the discount.
            </p>
          </div>
        </div>
      </section>

      {/* Floating Cart Button */}
      {cart.length > 0 && (
        <button
          onClick={() => setShowCart(!showCart)}
          className="fixed bottom-8 right-8 btn btn-primary shadow-lg text-lg"
        >
          🛒 Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </button>
      )}

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-3xl font-bold">Your Cart</h3>
              <button
                onClick={() => setShowCart(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="text-gray-600">Your cart is empty</p>
            ) : (
              <>
                <div className="space-y-6 mb-8">
                  {cart.map(item => (
                    <div key={item.workshopId} className="border-b pb-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-bold">{item.workshopTitle}</h4>
                        <p className="text-sm text-gray-600">${item.price} each</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 border rounded">
                          <button
                            onClick={() => updateQuantity(item.workshopId, item.quantity - 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.workshopId, item.quantity + 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-bold w-20 text-right">
                          ${item.price * item.quantity}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.workshopId)}
                          className="text-red-500 hover:text-red-700 font-bold"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {pricing.isGroupDiscount && (
                  <div className="bg-green-50 border border-green-200 rounded p-4 mb-6">
                    <p className="text-green-800 font-semibold mb-2">✓ Full Buyout Discount Applied!</p>
                    <p className="text-sm text-green-700">
                      15% off for reserving all 12 spots: Save ${pricing.discount.toFixed(2)}
                    </p>
                  </div>
                )}

                <div className="bg-gray-100 rounded p-4 mb-6 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${pricing.subtotal.toFixed(2)}</span>
                  </div>
                  {pricing.isGroupDiscount && (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Group Discount (15%):</span>
                      <span>-${pricing.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>${pricing.total.toFixed(2)}</span>
                  </div>
                </div>

                <button className="btn btn-primary w-full text-lg mb-3">
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => setShowCart(false)}
                  className="btn btn-outline w-full"
                >
                  Continue Shopping
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
