import { Navigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'

export default function RequireAdmin({ children }) {
  const user = useAuthStore((state) => state.user)
  const token = useAuthStore((state) => state.token)

  if (!token || !user || user.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  return children
}