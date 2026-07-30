import { useEffect, useState } from 'react'
import { CalendarDays, MessageCircle, MapPin, Phone } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import logoSrc from '../assets/logo.jpg'
import { ctaLinks } from '../ui/ctaLinks'

const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/casos-exito', label: 'Casos de Éxito' },
  { to: '/equipo-medico', label: 'Equipo Médico' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const activePath = location.pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ' +
        (scrolled
          ? 'bg-white/95 backdrop-blur-[18px] border-b border-brandTeal/10 shadow-[0_10px_30px_rgba(2,6,23,0.08)]'
          : 'bg-white/30 backdrop-blur-[18px] border-b border-brandTeal/10')
      }
      aria-label="Barra de navegación"
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <NavLink to="/" className="flex items-center" aria-label="Ir al inicio">
            <img src={logoSrc} alt="Centro Médico AREVA" className="h-10 w-auto" />
          </NavLink>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navegación">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  'rounded-full px-3 py-2 text-sm font-medium transition ' +
                  (isActive || activePath === item.to
                    ? 'bg-brandTeal text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900')
                }
                aria-current={activePath === item.to ? 'page' : undefined}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <NavLink
              to="/contacto"
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 ring-1 ring-slate-200/70"
            >
              <CalendarDays size={16} />
              <span>Solicitar info</span>
            </NavLink>

            <a
              href={ctaLinks.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white bg-brandTeal hover:bg-brandBlue shadow-[0_14px_40px_rgba(10,174,154,0.25)] ring-1 ring-white/20 transition"
            >
              <span>Agenda tu cita</span>
            </a>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl ring-1 ring-slate-200/70 bg-white/60 hover:bg-white/80 transition"
            aria-label="Abrir menú"
            onClick={() => setMobileOpen((s) => !s)}
          >
            <span className="sr-only">Menú</span>
            <span aria-hidden="true" className="text-slate-900">
              ☰
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-[18px]">
          <div className="px-4 sm:px-6 lg:px-8 py-3">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    'rounded-xl px-3 py-3 text-left text-sm font-medium transition ' +
                    (isActive
                      ? 'bg-brandTeal/10 text-brandTeal'
                      : 'hover:bg-slate-100 text-slate-700')
                  }
                  aria-current={activePath === item.to ? 'page' : undefined}
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="grid gap-2 pt-2">
                <a
                  href={ctaLinks.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white bg-brandTeal hover:bg-brandBlue transition"
                >
                  <CalendarDays size={16} /> Agenda tu cita
                </a>

                <a
                  href={ctaLinks.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-900 bg-slate-50 ring-1 ring-slate-200/70 hover:bg-white transition"
                >
                  <MessageCircle size={16} /> WhatsApp / contacto
                </a>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                  <MapPin size={14} /> Ubicación a confirmar
                  <Phone size={14} /> Teléfono a confirmar
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

