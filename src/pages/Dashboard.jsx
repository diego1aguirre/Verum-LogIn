import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const navigate = useNavigate()
  const { session } = useAuth()

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Bienvenido a PCR Verum</h1>
        <p className="text-sm text-gray-500 mb-8">
          Logged in as <span className="font-medium text-gray-700">{session?.user?.email}</span>
        </p>
        <button
          onClick={handleLogout}
          className="bg-gray-900 text-white rounded-lg px-5 py-2 text-sm font-medium hover:bg-gray-700 transition-colors"
        >
          Log out
        </button>
      </div>
    </div>
  )
}
