import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import Button from '../components/Button'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <main className="flex-1 bg-ivory px-8 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="font-serif text-3xl text-charcoal-text">Admin Dashboard</h1>
            <p className="font-sans text-sm text-charcoal-text/60 mt-1">
              Logged in as {user?.name}
            </p>
          </div>
          <Button variant="secondary" onClick={handleLogout}>Log Out</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/admin/products"
            className="border border-charcoal-text/20 p-8 hover:border-burgundy transition-colors"
          >
            <h2 className="font-serif text-xl text-charcoal-text mb-2">Products</h2>
            <p className="font-sans text-sm text-charcoal-text/60">
              Add, edit, or remove pieces from the collection
            </p>
          </Link>

          <Link
            to="/admin/bespoke-requests"
            className="border border-charcoal-text/20 p-8 hover:border-burgundy transition-colors"
          >
            <h2 className="font-serif text-xl text-charcoal-text mb-2">Bespoke Requests</h2>
            <p className="font-sans text-sm text-charcoal-text/60">
              Review incoming custom order inquiries
            </p>
          </Link>
        </div>
      </div>
    </main>
  )
}