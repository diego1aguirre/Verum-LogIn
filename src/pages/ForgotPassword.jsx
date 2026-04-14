import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { friendlyError } from '../lib/errors'
import AuthCard from '../components/AuthCard'
import Spinner from '../components/Spinner'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ForgotPassword() {
  const [email, setEmail]           = useState('')
  const [fieldError, setFieldError] = useState(null)
  const [serverError, setServerError] = useState(null)
  const [loading, setLoading]       = useState(false)
  const [sent, setSent]             = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError(null)
    if (!EMAIL_RE.test(email)) { setFieldError('Ingresa un correo válido.'); return }
    setFieldError(null)
    setLoading(true)

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })

    if (error) { setServerError(friendlyError(error)) }
    else { setSent(true) }
    setLoading(false)
  }

  if (sent) {
    return (
      <AuthCard title="Revisa tu correo">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mx-auto">
            <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-sm text-gray-600">
            Te enviamos un enlace a <span className="font-medium text-gray-900">{email}</span> para restablecer tu contraseña.
          </p>
          <p className="text-xs text-gray-400">
            Si no lo ves, revisa tu carpeta de spam.
          </p>
          <Link
            to="/login"
            className="block mt-4 text-sm text-gray-900 font-medium hover:underline"
          >
            Volver al inicio de sesión
          </Link>
        </div>
      </AuthCard>
    )
  }

  return (
    <AuthCard title="¿Olvidaste tu contraseña?">
      <p className="text-sm text-gray-500 mb-6 -mt-2">
        Ingresa tu correo y te enviaremos un enlace para crear una nueva contraseña.
      </p>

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
              fieldError ? 'border-red-400 focus:ring-red-400' : 'border-gray-300'
            }`}
            placeholder="tu@correo.com"
          />
          {fieldError && (
            <p className="mt-1 text-xs text-red-600">{fieldError}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-700 disabled:opacity-50 transition-colors"
        >
          {loading && <Spinner />}
          {loading ? 'Enviando…' : 'Enviar enlace'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        <Link to="/login" className="text-gray-900 font-medium hover:underline">
          Volver al inicio de sesión
        </Link>
      </p>
    </AuthCard>
  )
}
