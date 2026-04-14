export default function AuthCard({ title, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">

        {/* App name */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">PCR Verum</h1>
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
