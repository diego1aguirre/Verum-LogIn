import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { friendlyError } from '../lib/errors'
import AuthCard from '../components/AuthCard'
import Spinner from '../components/Spinner'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading]         = useState(false)

  function validate() {
    const errs = {}
    if (!EMAIL_RE.test(email))  errs.email    = 'Ingresa un correo válido.'
    if (password.length < 8)    errs.password = 'La contraseña debe tener al menos 8 caracteres.'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError(null)
    const errs = validate()
    if (Object.keys(errs).length) { setFieldErrors(errs); return }
    setFieldErrors({})
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setServerError(friendlyError(error)) }
    else { navigate('/dashboard') }
    setLoading(false)
  }

  return (
    <AuthCard title="Iniciar sesión">

      {serverError && (
        <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 ${
              fieldErrors.email ? 'border-red-400 focus:ring-red-400' : 'border-gray-300'
            }`}
            placeholder="tu@correo.com"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-sm font-medium text-gray-700">Contraseña</label>
            <Link to="/forgot-password" className="text-xs text-gray-500 hover:text-gray-800 hover:underline">
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 ${
              fieldErrors.password ? 'border-red-400 focus:ring-red-400' : 'border-gray-300'
            }`}
            placeholder="Tu contraseña"
          />
          {fieldErrors.password && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-700 disabled:opacity-50 transition-colors"
        >
          {loading && <Spinner />}
          {loading ? 'Ingresando…' : 'Iniciar sesión'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        ¿No tienes cuenta?{' '}
        <Link to="/signup" className="text-gray-900 font-medium hover:underline">
          Regístrate
        </Link>
      </p>
    </AuthCard>
  )
}
