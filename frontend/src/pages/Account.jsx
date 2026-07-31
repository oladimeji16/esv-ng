import { useState, useEffect } from 'react'
import useAuthStore from '../store/authStore'
import { apiFetch } from '../utils/api'
import Button from '../components/Button'

export default function Account() {
  const user = useAuthStore((state) => state.user)
  const token = useAuthStore((state) => state.token)
  const login = useAuthStore((state) => state.login)
  const logout = useAuthStore((state) => state.logout)

  const [mode, setMode] = useState('login') // 'login' or 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(true)

  const isLoggedIn = !!token && !!user

  useEffect(() => {
    if (!isLoggedIn) return
    apiFetch('/orders/mine')
      .then((data) => {
        setOrders(data)
        setOrdersLoading(false)
      })
      .catch(() => setOrdersLoading(false))
  }, [isLoggedIn])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register'
      const body =
        mode === 'login'
          ? { email: form.email, password: form.password }
          : { name: form.name, email: form.email, password: form.password }

      const res = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Something went wrong')

      login(data.token, data.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (!isLoggedIn) {
    return (
      <main className="flex-1 flex items-center justify-center bg-ivory px-8 py-16">
        <div className="w-full max-w-sm">
          <div className="flex gap-6 mb-8 justify-center font-sans text-sm uppercase tracking-wide">
            <button
              onClick={() => setMode('login')}
              className={mode === 'login' ? 'text-burgundy border-b border-burgundy pb-1' : 'text-charcoal-text/50'}
            >
              Log In
            </button>
            <button
              onClick={() => setMode('register')}
              className={mode === 'register' ? 'text-burgundy border-b border-burgundy pb-1' : 'text-charcoal-text/50'}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {mode === 'register' && (
              <div>
                <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
                />
              </div>
            )}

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
              <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Password</label>
              <input
                type="password"
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
              />
            </div>

            {error && <p className="font-sans text-sm text-burgundy">{error}</p>}

            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? 'Please wait...' : mode === 'login' ? 'Log In' : 'Create Account'}
            </Button>
          </form>
        </div>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-ivory px-8 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="font-serif text-3xl text-charcoal-text">My Account</h1>
            <p className="font-sans text-sm text-charcoal-text/60 mt-1">
              Welcome back, {user.name}
            </p>
          </div>
          <Button variant="secondary" onClick={logout}>Log Out</Button>
        </div>

        <h2 className="font-serif text-xl text-charcoal-text mb-6">Order History</h2>

        {ordersLoading ? (
          <p className="font-sans text-charcoal-text/60">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="font-sans text-charcoal-text/60">
            You haven't placed any orders yet.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order) => (
              <div key={order.id} className="border border-charcoal-text/10 p-5">
                <div className="flex justify-between font-sans text-sm text-charcoal-text/60 mb-3">
                  <span>Order #{order.id.slice(-8)}</span>
                  <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex flex-col gap-1 mb-3">
                  {order.items.map((item) => (
                    <p key={item.id} className="font-sans text-sm text-charcoal-text">
                      {item.qty} × Size {item.size} — ₦{(item.price / 100).toLocaleString()}
                    </p>
                  ))}
                </div>
                <div className="flex justify-between font-sans text-sm">
                  <span className="text-charcoal-text/60 capitalize">
                    {order.paymentStatus} · {order.fulfillmentStatus}
                  </span>
                  <span className="text-charcoal-text font-medium">
                    ₦{(order.total / 100).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}