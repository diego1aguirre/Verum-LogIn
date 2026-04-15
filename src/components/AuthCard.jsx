export default function AuthCard({ title, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src="https://pcrverum.mx/wp-content/uploads/2021/08/logo.cliente.png" alt="PCR Verum" className="h-12 w-auto" />
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          {title && (
            <h2 className="text-lg font-semibold text-gray-900 mb-6">{title}</h2>
          )}
          {children}
        </div>

      </div>
    </div>
  )
}
