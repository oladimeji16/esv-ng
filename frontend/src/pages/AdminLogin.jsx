import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import Button from '../components/Button'

export default function AdminLogin() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Login failed')
      }

      if (data.user.role !== 'admin') {
        throw new Error('This account does not have admin access')
      }

      login(data.token, data.user)
      navigate('/admin')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex-1 flex items-center justify-center bg-ivory px-8">
      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-5">
        <h1 className="font-serif text-3xl text-charcoal-text text-center mb-4">Admin Login</h1>

        <div>
          <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
          />
        </div>

        <div>
          <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
          />
        </div>

        {error && <p className="font-sans text-sm text-burgundy">{error}</p>}

        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log In'}
        </Button>
      </form>
    </main>
  )
}