export default function SignInLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="mb-6 text-center">
          <div className="w-12 h-12 mx-auto rounded-md bg-primary flex items-center justify-center text-white font-semibold">
            AS
          </div>
          <h2 className="mt-4 text-xl font-semibold text-gray-800">
            Sign in to Absensi Seleksi
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Please sign in to continue
          </p>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}
