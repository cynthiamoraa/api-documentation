export  function Header({ onOpenDns, showToast, onToggleSidebar, sidebarOpen }) {
  return (
    <header
      className="fixed top-0 left-0 right-0 h-[60px] z-40 flex items-center gap-4 px-4 md:px-6"
      style={{ backgroundColor: '#0f0f12', borderBottom: '1px solid #2a2a35' }}
    >
      {/* Hamburger / X — mobile only */}
      <button
        onClick={onToggleSidebar}
        aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={sidebarOpen}
        className="flex md:hidden items-center justify-center w-8 h-8 rounded-lg flex-shrink-0
                   text-nxs-secondary hover:text-nxs-text hover:bg-nxs-panel transition-all duration-150"
      >
        {sidebarOpen ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
               stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <line x1="2" y1="2" x2="14" y2="14" />
            <line x1="14" y1="2" x2="2" y2="14" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
               stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <line x1="1" y1="4"  x2="15" y2="4"  />
            <line x1="1" y1="8"  x2="15" y2="8"  />
            <line x1="1" y1="12" x2="15" y2="12" />
          </svg>
        )}
      </button>

      {/* Logo */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <div
          className="w-7 h-7 rounded-[6px] flex items-center justify-center
                     text-[11px] font-bold font-mono text-nxs-accent"
          style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid #6366f1' }}
        >
          N
        </div>
        <span className="text-[15px] font-semibold tracking-tight text-nxs-text">
          Nexuscale
        </span>
      </div>

      <span
        className="hidden sm:inline text-[10px] font-mono text-nxs-accent px-2 py-0.5 rounded tracking-wide"
        style={{ border: '1px solid rgba(99,102,241,0.35)' }}
      >
        API v2
      </span>

      {/* Nav */}
      <nav className="ml-auto flex items-center gap-3 md:gap-6">
        <a href="#" className="hidden md:block text-[13px] text-nxs-secondary hover:text-nxs-text transition-colors duration-150">Overview</a>
        <a href="#" className="hidden md:block text-[13px] text-nxs-secondary hover:text-nxs-text transition-colors duration-150">Changelog</a>
        <a href="#" className="hidden md:block text-[13px] text-nxs-secondary hover:text-nxs-text transition-colors duration-150">Support</a>

        <button
          onClick={onOpenDns}
          className="hidden md:block text-[13px] text-nxs-secondary hover:text-nxs-text transition-colors duration-150"
        >
          DNS Setup
        </button>

        <button
          onClick={() => showToast('Redirecting to API key management…')}
          className="flex-shrink-0 text-[12px] font-medium px-3 md:px-4 py-1.5 rounded-lg
                     text-nxs-accent transition-all duration-150"
          style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid #6366f1' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.30)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.20)' }}
        >
          Get API Key →
        </button>
      </nav>
    </header>
  )
}
