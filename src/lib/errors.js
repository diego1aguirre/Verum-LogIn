// Maps Supabase English error messages to friendly Spanish equivalents.
// Always call friendlyError(error) before showing anything to the user.

const errorMap = [
  ['Invalid login credentials',                     'Correo o contraseña incorrectos.'],
  ['Email already registered',                      'Este correo ya está registrado.'],
  ['User already registered',                       'Este correo ya está registrado.'],
  ['Email not confirmed',                           'Debes confirmar tu correo antes de iniciar sesión.'],
  ['Password should be at least',                   'La contraseña debe tener al menos 8 caracteres.'],
  ['User not found',                                'No existe una cuenta con este correo.'],
  ['Token has expired or is invalid',               'El enlace expiró o no es válido. Solicita uno nuevo.'],
  ['New password should be different',              'La nueva contraseña debe ser diferente a la anterior.'],
  ['Auth session missing',                          'Sesión no válida. Por favor inicia sesión de nuevo.'],
  ['rate limit',                                    'Demasiados intentos. Espera un momento e intenta de nuevo.'],
  ['signup_disabled',                               'El registro no está disponible en este momento.'],
  ['Email link is invalid or has expired',          'El enlace expiró o no es válido. Solicita uno nuevo.'],
  ['over_email_send_rate_limit',                    'Demasiados intentos. Espera un momento e intenta de nuevo.'],
]

export function friendlyError(error) {
  if (!error) return null
  const msg = error.message ?? ''
  for (const [key, translation] of errorMap) {
    if (msg.toLowerCase().includes(key.toLowerCase())) return translation
  }
  return 'Ocurrió un error. Por favor intenta de nuevo.'
}
