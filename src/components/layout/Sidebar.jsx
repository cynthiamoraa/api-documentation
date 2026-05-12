import { useEffect } from 'react'
import {MethodBadge} from '../ui/MethodBadge'
import { CATEGORIES, NAV_ENDPOINTS, SECTIONS } from '../../constants/data'

export  function Sidebar({ activeFilter, onFilterChange, activeSectionId, open, onClose }) {
  const visibleEndpoints =
    activeFilter === 'all'
      ? NAV_ENDPOINTS
      : NAV_ENDPOINTS.filter((e) => e.cat === activeFilter)

  // Close on Escape key
  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  // Lock body scroll on mobile when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  function scrollToSection(sectionId) {
    const el = document.getElementById('section-' + sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    onClose() // always close on mobile after tap
  }

  return (
    <>
      {/* ── Backdrop — mobile only, sits behind sidebar ── */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="md:hidden fixed inset-0 z-30 bg-black/60 transition-opacity duration-300"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }}
      />

      {/* ── Sidebar panel ── */}
      <aside
        aria-label="API navigation"
        className="fixed top-[60px] left-0 bottom-0 w-[260px] z-40
                   overflow-y-auto py-5 no-scrollbar
                   transition-transform duration-300 ease-in-out"
        style={{
          backgroundColor: '#0f0f12',
          borderRight: '1px solid #2a2a35',
          // On desktop: always visible. On mobile: slide in/out via transform.
          // We use a CSS custom property trick so Tailwind's md: breakpoint
          // still controls it, but the mobile state is driven by inline style.
          transform: open ? 'translateX(0)' : 'translateX(-100%)',
        }}
      >
        {/* ── Override transform back to 0 on md+ via a style tag ── */}
        <style>{`@media (min-width: 768px) { aside[aria-label="API navigation"] { transform: translateX(0) !important; } }`}</style>

        {/* ── Category filters ── */}
        <div className="mb-4">
          <p className="text-[10px] font-mono font-semibold uppercase tracking-[1px]
                        text-nxs-muted px-5 pb-2 pt-1">
            Filter by category
          </p>
          <div className="flex flex-col gap-[2px] px-4">
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => onFilterChange(cat.id)}
                  className="flex items-center gap-2.5 px-3 py-[7px] rounded-lg
                             text-[13px] w-full text-left transition-all duration-150"
                  style={{
                    background: isActive ? 'rgba(99,102,241,0.18)' : 'transparent',
                    border:     isActive ? '1px solid rgba(99,102,241,0.28)' : '1px solid transparent',
                    color:      isActive ? '#6366f1' : '#9898b8',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = '#222228'
                      e.currentTarget.style.color = '#f0f0f8'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.color = '#9898b8'
                    }
                  }}
                >
                  <span
                    className="w-[6px] h-[6px] rounded-full flex-shrink-0"
                    style={{ background: cat.dot }}
                  />
                  <span className="flex-1">{cat.label}</span>
                  <span
                    className="text-[10px] font-mono px-[6px] py-[1px] rounded text-nxs-muted"
                    style={{ background: '#28282f' }}
                  >
                    {cat.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Endpoint list ── */}
        <div className="mt-2">
          <p className="text-[10px] font-mono font-semibold uppercase tracking-[1px]
                        text-nxs-muted px-5 pb-2">
            Endpoints
          </p>

          {SECTIONS
            .filter((s) => activeFilter === 'all' || s.cat === activeFilter)
            .map((section) => {
              const endpoints = visibleEndpoints.filter((e) => e.section === section.id)
              if (!endpoints.length) return null
              const isSectionActive = activeSectionId === section.id

              return (
                <div key={section.id} className="mb-1">
                  {/* Section heading */}
                  <button
                    onClick={() => scrollToSection(section.id)}
                    className="w-full flex items-center justify-between px-5 py-[6px]
                               text-left cursor-pointer transition-colors duration-150
                               hover:bg-nxs-panel"
                    style={{ color: isSectionActive ? '#6366f1' : '#5a5a7a' }}
                  >
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-widest">
                      {section.label}
                    </span>
                    {isSectionActive && (
                      <span className="text-[8px]" style={{ color: '#6366f1' }}>●</span>
                    )}
                  </button>

                  {/* Endpoint rows — key uses method+path to avoid duplicate-path collisions */}
                  {endpoints.map((ep) => {
                    const isActive = activeSectionId === ep.section
                    return (
                      <button
                        key={`${ep.method}-${ep.path}`}
                        onClick={() => scrollToSection(ep.section)}
                        className="flex items-center gap-2 px-5 py-[5px] w-full text-left
                                   transition-all duration-150 border-l-2"
                        style={{
                          borderLeftColor: isActive ? '#6366f1' : 'transparent',
                          background:      isActive ? 'rgba(99,102,241,0.08)' : 'transparent',
                          color:           isActive ? '#6366f1' : '#9898b8',
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.color = '#f0f0f8'
                            e.currentTarget.style.background = '#222228'
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.color = '#9898b8'
                            e.currentTarget.style.background = 'transparent'
                          }
                        }}
                      >
                        <MethodBadge method={ep.method} />
                        <span className="font-mono text-[12px] truncate">{ep.path}</span>
                      </button>
                    )
                  })}
                </div>
              )
            })}
        </div>
      </aside>
    </>
  )
}
