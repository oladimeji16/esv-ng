import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useCartStore from '../store/cartStore'
import Button from '../components/Button'

const SHIPPING_FEE = 250000 // ₦2,500 flat rate placeholder, in kobo

export default function Checkout() {
  const navigate = useNavigate()
  const items = useCartStore((state) => state.items)
  const getSubtotal = useCartStore((state) => state.getSubtotal)
  const subtotal = getSubtotal()
  const total = subtotal + SHIPPING_FEE

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    // Payment integration comes later — for now, just log what we'd send
    console.log('Would create order with:', {
      shippingAddress: form,
      items,
      subtotal,
      shippingFee: SHIPPING_FEE,
      total,
    })

    setSubmitting(false)
    alert('Order form captured — payment integration coming soon!')
  }

  if (items.length === 0) {
    return (
      <main className="flex-1 flex items-center justify-center bg-ivory">
        <p className="font-sans text-charcoal-text">Your cart is empty.</p>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-ivory px-8 py-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <h1 className="font-serif text-3xl text-charcoal-text mb-2">Checkout</h1>

          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              required
              value={form.fullName}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
            />
          </div>

          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
            />
          </div>

          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
            />
          </div>

          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Delivery Address</label>
            <input
              type="text"
              name="address"
              required
              value={form.address}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-sans text-sm text-charcoal-text/70 block mb-1">City</label>
              <input
                type="text"
                name="city"
                required
                value={form.city}
                onChange={handleChange}
                className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
              />
            </div>
            <div>
              <label className="font-sans text-sm text-charcoal-text/70 block mb-1">State</label>
              <input
                type="text"
                name="state"
                required
                value={form.state}
                onChange={handleChange}
                className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
              />
            </div>
          </div>

          {error && <p className="font-sans text-sm text-burgundy">{error}</p>}

          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Processing...' : 'Continue to Payment'}
          </Button>
        </form>

        <div className="bg-sand/40 p-8 h-fit">
          <h2 className="font-serif text-xl text-charcoal-text mb-6">Order Summary</h2>

          <div className="flex flex-col gap-4 mb-6">
            {items.map((item) => (
              <div key={`${item.productId}-${item.size}`} className="flex justify-between font-sans text-sm">
                <span className="text-charcoal-text">
                  {item.name} ({item.size}) × {item.qty}
                </span>
                <span className="text-charcoal-text/70">
                  ₦{((item.price * item.qty) / 100).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-charcoal-text/10 pt-4 flex flex-col gap-2">
            <div className="flex justify-between font-sans text-sm text-charcoal-text/70">
              <span>Subtotal</span>
              <span>₦{(subtotal / 100).toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-sans text-sm text-charcoal-text/70">
              <span>Shipping</span>
              <span>₦{(SHIPPING_FEE / 100).toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-sans text-lg text-charcoal-text font-medium mt-2">
              <span>Total</span>
              <span>₦{(total / 100).toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}