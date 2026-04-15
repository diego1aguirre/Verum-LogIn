import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { friendlyError } from '../lib/errors'
import AuthCard from '../components/AuthCard'
import Spinner from '../components/Spinner'

const EMAIL_RE   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ALLOWED_DOMAIN = '@verum.mx'

export default function SignUp() {
  const navigate = useNavigate()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading]         = useState(false)

  function validate() {
    const errs = {}
    if (!EMAIL_RE.test(email))                          errs.email    = 'Ingresa un correo válido.'
    else if (!email.toLowerCase().endsWith(ALLOWED_DOMAIN)) errs.email = 'Only PCR Verum email addresses are allowed.'
    if (password.length < 8)                            errs.password = 'La contraseña debe tener al menos 8 caracteres.'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError(null)
    const errs = validate()
    if (Object.keys(errs).length) { setFieldErrors(errs); return }
    setFieldErrors({})
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) { setServerError(friendlyError(error)) }
    else { navigate('/dashboard') }
    setLoading(false)
  }

  return (
    <AuthCard title="Crear cuenta">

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
          <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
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

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-700 disabled:opacity-50 transition-colors"
        >
          {loading && <Spinner />}
          {loading ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" className="text-gray-900 font-medium hover:underline">
          Inicia sesión
        </Link>
      </p>
    </AuthCard>
  )
}
