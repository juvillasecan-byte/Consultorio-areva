import { MapPin, Phone, Clock, MessageCircle, Mail, ArrowUp } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { ctaLinks } from '../ui/ctaLinks'
import logoSrc from '../assets/logo.jpg'

const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/casos-exito', label: 'Casos de Éxito' },
  { to: '/equipo-medico', label: 'Equipo Médico' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-brandTeal text-white" aria-label="Pie de página">
      <div className="px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <img src={logoSrc} alt="Centro Médico AREVA" className="h-10 w-auto brightness-0 invert" />
            <p className="mt-4 text-sm text-white/90 leading-relaxed">
              Centro Médico de Rehabilitación comprometido con el cuidado integral de tu salud y bienestar.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Enlaces</h3>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="text-sm text-white/85 hover:text-white transition"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Contacto</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-white/70 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-white/85">Urb. Jardin Etapa 2 Lote 4, Sullana</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-white/70 shrink-0" aria-hidden="true" />
                <a href={ctaLinks.phone} className="text-sm text-white/85 hover:text-white transition">
                  {ctaLinks.phone.replace('tel:', '')}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-white/70 shrink-0" aria-hidden="true" />
                <span className="text-sm text-white/85">Lun–Sáb · 08:00am–01:00pm 03:00pm–08:00pm</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-white/70 shrink-0" aria-hidden="true" />
                <a
                  href={ctaLinks.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-white/85 hover:text-white transition"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Atención</h3>
            <p className="mt-4 text-sm text-white/85 leading-relaxed">
              Agenda tu cita y recibe atención personalizada. Estamos listos para ayudarte en tu recuperación.
            </p>
            <a
              href={ctaLinks.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brandTeal px-4 py-2.5 text-sm font-semibold text-white hover:bg-brandBlue transition"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar cita
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 sm:px-10 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/70">
          &copy; {new Date().getFullYear()} Centro Médico AREVA. Todos los derechos reservados.
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition"
          aria-label="Volver arriba"
        >
          Volver arriba
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  )
}
