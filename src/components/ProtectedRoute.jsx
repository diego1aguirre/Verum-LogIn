import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { session } = useAuth()

  // Still resolving session from Supabase — render nothing to avoid flicker
  if (session === undefined) return null

  if (!session) return <Navigate to="/login" replace />

  return children
}
