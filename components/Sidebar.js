export default function Sidebar({
  collapsed = false,
  mobileOpen = false,
  onClose = () => {},
}) {
  const base = collapsed ? "w-20" : "w-64";

  // Mobile overlay
  if (mobileOpen) {
    return (
      <div className="fixed inset-0 z-40 md:hidden">
        <div className="absolute inset-0 bg-black/30" onClick={onClose} />
        <aside
          className={`absolute left-0 top-0 bottom-0 ${base} bg-white border-r border-gray-200 p-6 sidebar-transition`}
        >
          <div className="mb-8">
            <div className="text-lg font-semibold text-primary">Absensi</div>
            <div className="text-xs text-gray-500">Seleksi</div>
          </div>

          <nav className="space-y-2">
            <a
              className="block px-3 py-2 rounded-md bg-primary/10 text-primary"
              href="#"
            >
              Dashboard
            </a>
            <a
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50"
              href="#"
            >
              Participants
            </a>
            <a
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50"
              href="#"
            >
              Settings
            </a>
          </nav>
        </aside>
      </div>
    );
  }

  return (
    <aside
      className={`${base} bg-white border-r border-gray-200 min-h-screen p-6 hidden md:block sidebar-transition`}
    >
      <div
        className={`mb-8 sidebar-content ${collapsed ? "opacity-0 -translate-x-1" : "opacity-100 translate-x-0"}`}
      >
        <div className="text-lg font-semibold text-primary">Absensi</div>
        <div className="text-xs text-gray-500">Seleksi</div>
      </div>

      <nav className="space-y-2">
        {collapsed ? (
          <div className="flex flex-col items-center gap-2">
            <a
              className="p-2 rounded-md text-primary"
              href="#"
              title="Dashboard"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6z"
                />
              </svg>
            </a>
            <a
              className="p-2 rounded-md text-gray-700"
              href="#"
              title="Participants"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m0-4a4 4 0 110-8 4 4 0 010 8z"
                />
              </svg>
            </a>
            <a
              className="p-2 rounded-md text-gray-700"
              href="#"
              title="Settings"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 3"
                />
              </svg>
            </a>
          </div>
        ) : (
          <>
            <a
              className="block px-3 py-2 rounded-md bg-primary/10 text-primary"
              href="#"
            >
              Dashboard
            </a>
            <a
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50"
              href="#"
            >
              Participants
            </a>
            <a
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50"
              href="#"
            >
              Settings
            </a>
          </>
        )}
      </nav>
    </aside>
  );
}
