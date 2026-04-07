const NAV_ITEMS = [
  { label: 'Inicio', active: true },
  { label: 'Origen', active: false },
  { label: 'Tostaduría', active: false },
  { label: 'Menú', active: false },
  { label: 'Ubicación', active: false },
]

export default function Navbar() {
  return (
    <nav
      className="relative z-20 w-full"
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">

        {/* ── Logo ─────────────────────────────────────────────── */}
        <a
          href="#"
          className="text-3xl tracking-tight font-serif text-white select-none"
          aria-label="Origen – Página de inicio"
        >
          Origen<sup className="text-sm align-super">®</sup>
        </a>

        {/* ── Menu items ───────────────────────────────────────── */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {NAV_ITEMS.map(({ label, active }) => (
            <li key={label}>
              <a
                href="#"
                className="text-sm font-sans transition-colors duration-200 hover:text-white"
                style={{ color: active ? '#FFFFFF' : '#D1D5DB' }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── CTA ──────────────────────────────────────────────── */}
        <button
          className="rounded-full px-6 py-2.5 text-sm font-sans font-medium transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          style={{ backgroundColor: '#FFFFFF', color: '#000000' }}
        >
          Pedir Ahora
        </button>

      </div>
    </nav>
  )
}
