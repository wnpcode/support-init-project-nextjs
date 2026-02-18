export default function Header({
  onToggleSidebar,
  onCollapseToggle,
  collapsed = false,
}) {
  return (
    <header className="bg-white border-b border-gray-200 py-4 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {/* mobile menu button */}
        <button
          onClick={onToggleSidebar}
          className="-ml-2 p-2 rounded-md md:hidden bg-transparent hover:bg-gray-100"
          aria-label="Toggle sidebar"
        >
          <svg
            className="w-6 h-6 text-gray-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center text-white font-semibold">
          AS
        </div>
        <div>
          <div className="text-sm font-medium text-gray-800">
            Absensi Seleksi
          </div>
          <div className="text-xs text-gray-500">
            Manage selection attendance
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onCollapseToggle}
            aria-label="Toggle collapse"
            className="p-2 rounded-md hover:bg-gray-100"
          >
            {collapsed ? (
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            )}
          </button>
        </div>

        <button className="px-4 py-2 bg-primary text-white rounded-md text-sm">
          New
        </button>
        <div className="w-8 h-8 rounded-full bg-gray-200" />
      </div>
    </header>
  );
}
