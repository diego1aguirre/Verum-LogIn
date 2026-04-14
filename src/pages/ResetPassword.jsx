import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { friendlyError } from '../lib/errors'
import { useAuth } from '../context/AuthContext'
import AuthCard from '../components/AuthCard'
import Spinner from '../components/Spinner'

export default function ResetPassword() {
  const navigate = useNavigate()
  const { session } = useAuth()
  const [password, setPassword]     = useState('')
  const [confirm, setConfirm]       = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading]       = useState(false)

  // Still waiting for Supabase to exchange the recovery token
  if (session === undefined) {
    return (
      <AuthCard>
        <div className="flex justify-center py-4">
          <Spinner />
        </div>
      </AuthCard>
    )
  }

  // No session — the link is invalid or has already been used
  if (!session) {
    return (
      <AuthCard title="Enlace no válido">
        <p className="text-sm text-gray-500 text-center">
          Este enlace expiró o ya fue usado. Solicita uno nuevo desde la página de inicio de sesión.
        </p>
        <button
          onClick={() => navigate('/forgot-password')}
          className="mt-6 w-full bg-gray-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-700 transition-colors"
        >
          Solicitar nuevo enlace
        </button>
      </AuthCard>
    )
  }

  function validate() {
    const errs = {}
    if (password.length < 8)   errs.password = 'La contraseña debe tener al menos 8 caracteres.'
    if (password !== confirm)   errs.confirm  = 'Las contraseñas no coinciden.'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError(null)
    const errs = validate()
    if (Object.keys(errs).length) { setFieldErrors(errs); return }
    setFieldErrors({})
    setLoading(true)

    const { error } = await supabase.auth.updateUser({ password })

    if (error) { setServerError(friendlyError(error)) }
    else { navigate('/dashboard') }
    setLoading(false)
  }

  return (
    <AuthCard title="Nueva contraseña">
      <p className="text-sm text-gray-500 mb-6 -mt-2">
        Elige una contraseña segura para tu cuenta.
      </p>

      {serverError && (
        <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nueva contraseña</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 ${
              fieldErrors.password ? 'border-red-400 focus:ring-red-400' : 'border-gray-300'
            }`}
            placeholder="Mínimo 8 caracteres"
          />
          {fieldErrors.password && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar contraseña</label>
          <input
            type="password"
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 ${
              fieldErrors.confirm ? 'border-red-400 focus:ring-red-400' : 'border-gray-300'
            }`}
            placeholder="Repite tu contraseña"
          />
          {fieldErrors.confirm && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.confirm}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-700 disabled:opacity-50 transition-colors"
        >
          {loading && <Spinner />}
          {loading ? 'Guardando…' : 'Guardar contraseña'}
        </button>
      </form>
    </AuthCard>
  )
}
