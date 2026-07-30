import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Clock, Phone, MessageCircle, Send, User, Mail, CalendarDays } from 'lucide-react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import { ctaLinks } from '../ui/ctaLinks'
import logoSrc from '../assets/logocontacto.png'

import ubi1 from '../assets/ubi 1.jpeg'
import ubi2 from '../assets/ubi 2.jpeg'
import ubi3 from '../assets/ubi 3.jpeg'
import ubi4 from '../assets/ubi 4.jpeg'

const googleMapsEmbedSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.3830533500977!2d-80.7035079!3d-4.907497200000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9035fb001714b833%3A0x82282a15ba645248!2sCentro%20de%20terapia%20Y%20Rehabilitaci%C3%B3n%20Areva!5e1!3m2!1ses-419!2spe!4v1783741634454!5m2!1ses-419!2spe'
const googleMapsDirectionsLink =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent('Centro de terapia y Rehabilitación Areva')

const contactInfo = [
  { Icon: MapPin, label: 'Dirección', value: 'Urb. Jardin Etapa 2, Sullana' },
  { Icon: Clock, label: 'Horario', value: 'Lun–Sáb · 08:00am–01:00pm 03:00pm–08:00pm' },
  { Icon: Phone, label: 'Teléfono', value: ctaLinks.phone.replace('tel:', ''), href: ctaLinks.phone },
  { Icon: MessageCircle, label: 'WhatsApp', value: 'Agenda con nosotros', href: ctaLinks.whatsapp },
]

export default function Contacto() {
  const onSubmit = (e) => {
    e.preventDefault()
    const formEl = e.currentTarget
    const fd = new FormData(formEl)
    const get = (k) => (fd.get(k) ?? '').toString()

    const values = {
      nombre: get('nombre'),
      telefono: get('telefono'),
      correo: get('correo'),
      servicio: get('servicio'),
      fecha: get('fecha'),
      mensaje: get('mensaje'),
    }

    const errors = {}
    if (!values.nombre?.trim()) errors.nombre = 'El nombre es obligatorio'
    if (!values.telefono?.trim()) errors.telefono = 'El teléfono es obligatorio'
    if (!values.correo?.trim()) errors.correo = 'El correo es obligatorio'
    if (!values.mensaje?.trim()) errors.mensaje = 'El mensaje es obligatorio'
    if (values.correo?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.correo)) errors.correo = 'Correo no válido'

    const errorEls = formEl.querySelectorAll('[data-error]')
    errorEls.forEach((el) => (el.textContent = ''))

    Object.entries(errors).forEach(([key, msg]) => {
      const el = formEl.querySelector(`[data-error="${key}"]`)
      if (el) el.textContent = msg
    })

    if (Object.keys(errors).length > 0) return

    const msg =
      '*CENTRO MÉDICO AREVA*\n\n*Nueva Solicitud*\n\n' +
      `*Nombre:* ${values.nombre}\n` +
      `*Teléfono:* ${values.telefono}\n` +
      `*Correo:* ${values.correo}\n` +
      `*Servicio:* ${values.servicio || '—'}\n` +
      `*Fecha:* ${values.fecha || '—'}\n` +
      `*Mensaje:* ${values.mensaje}`

    window.open(`https://wa.me/51953019100?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-brandTeal/10 via-brandTeal/5 to-white" />
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:flex items-center justify-center pr-10">
          <motion.img
            src={logoSrc}
            alt="AREVA"
            className="h-64 xl:h-72 w-auto opacity-90"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 0.9, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ imageRendering: 'auto' }}
          />
        </div>

        <div className="relative z-10 px-6 sm:px-10 lg:px-16 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-brandTeal/10 ring-1 ring-brandTeal/20 px-4 py-2 text-sm text-brandTeal font-medium mb-5"
            >
              <span className="h-2 w-2 rounded-full bg-brandTeal" aria-hidden="true" />
              Contacto
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.15]"
            >
              Hablemos de tu{" "}
              <span className="text-brandTeal">evaluación</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-5 text-lg text-slate-600 max-w-xl"
            >
              Completa el formulario y te contactaremos a la brevedad para agendar tu cita.
            </motion.p>
          </div>
        </div>
      </section>

      {/* FORMULARIO + INFO */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-brandBlue/[0.04] to-brandTeal/[0.04]">
        <div className="px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Formulario */}
            <motion.form
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3 bg-white rounded-2xl ring-1 ring-brandTeal/15 shadow-soft p-6 md:p-8"
              aria-label="Formulario de contacto"
              onSubmit={onSubmit}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-brandTeal/10 ring-1 ring-brandTeal/20 flex items-center justify-center text-brandTeal">
                  <Send className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-semibold text-slate-900">Solicita tu evaluación</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Nombre', name: 'nombre', type: 'text', placeholder: 'Tu nombre completo', Icon: User },
                  { label: 'Teléfono', name: 'telefono', type: 'tel', placeholder: 'Número de contacto', Icon: Phone },
                  { label: 'Correo', name: 'correo', type: 'email', placeholder: 'Correo electrónico', Icon: Mail },
                  { label: 'Servicio', name: 'servicio', type: 'text', placeholder: 'Ej: Terapia Física', Icon: CalendarDays },
                  { label: 'Fecha preferida', name: 'fecha', type: 'date', placeholder: '', Icon: null },
                ].map((f) => (
                  <label key={f.name} className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-brandTeal">{f.label}</span>
                    <div className="relative">
                      {f.Icon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-brandTeal/50">
                          <f.Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      )}
                      <input
                        name={f.name}
                        type={f.type}
                        placeholder={f.placeholder}
                        className={`w-full rounded-xl bg-brandBlue/[0.03] ring-1 ring-brandTeal/20 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTeal ${f.Icon ? 'pl-10' : ''}`}
                      />
                    </div>
                    <span data-error={f.name} className="text-[11px] text-red-500 min-h-[14px]" />
                  </label>
                ))}

                <label className="flex flex-col gap-1.5 md:col-span-2">
                  <span className="text-xs font-semibold text-brandTeal">Mensaje</span>
                  <textarea
                    name="mensaje"
                    rows={3}
                    placeholder="Cuéntanos brevemente tu caso…"
                    className="w-full rounded-xl bg-brandBlue/[0.03] ring-1 ring-brandTeal/20 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTeal"
                  />
                  <span data-error="mensaje" className="text-[11px] text-red-500 min-h-[14px]" />
                </label>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <p className="text-xs text-slate-400 max-w-xs">
                  Al enviar, aceptas el uso de la información para coordinar tu atención.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brandTeal px-6 py-3 text-sm font-semibold text-white hover:bg-brandBlue shadow-primary transition"
                >
                  <Send className="h-4 w-4" />
                  Enviar solicitud
                </button>
              </div>
            </motion.form>

            {/* Info de contacto */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-2 space-y-4"
            >
              {contactInfo.map((info) => {
                const Tag = info.href ? 'a' : 'div'
                const extraProps = info.href ? { href: info.href, target: '_blank', rel: 'noreferrer' } : {}

                return (
                  <Tag
                    key={info.label}
                    {...extraProps}
                    className={`flex items-center gap-4 bg-white rounded-2xl ring-1 ring-brandTeal/15 shadow-soft p-5 ${info.href ? 'hover:ring-brandTeal/40 transition' : ''}`}
                  >
                    <div className="h-12 w-12 rounded-xl bg-brandTeal/10 ring-1 ring-brandTeal/20 flex items-center justify-center text-brandTeal shrink-0">
                      <info.Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500">{info.label}</div>
                      <div className="text-sm font-semibold text-slate-900">{info.value}</div>
                    </div>
                  </Tag>
                )
              })}

              <a
                href={ctaLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-brandTeal px-6 py-3.5 text-sm font-semibold text-white hover:bg-brandBlue shadow-primary transition mt-2"
              >
                <MessageCircle className="h-4 w-4" />
                Agendar por WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* UBÍCANOS - integrado desde index */}
      <section className="py-20 bg-white">
        <div className="px-6 sm:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">Ubícanos</h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              Conoce nuestras instalaciones y encuentra fácilmente cómo llegar.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {contactInfo.map((info) => {
              const Tag = info.href ? 'a' : 'div'
              const extraProps = info.href ? { href: info.href, target: '_blank', rel: 'noreferrer' } : {}

              return (
                <Tag
                  key={info.label}
                  {...extraProps}
                  className="rounded-2xl bg-slate-50 ring-1 ring-slate-200/70 p-5 flex items-center gap-3"
                >
                  <info.Icon className="h-5 w-5 text-brandTeal shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500">{info.label}</div>
                    <div className="text-sm font-semibold text-slate-900 truncate">{info.value}</div>
                  </div>
                </Tag>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            <div className="rounded-2xl overflow-hidden ring-1 ring-slate-200/70 shadow-soft bg-slate-50 p-2">
              <Swiper
                spaceBetween={8}
                slidesPerView={1}
                loop
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                navigation
                pagination={{ clickable: true }}
                modules={[Autoplay, Pagination, Navigation]}
                className="rounded-xl overflow-hidden"
              >
                {[ubi1, ubi2, ubi3, ubi4].map((src, i) => (
                  <SwiperSlide key={i}>
                    <div className="aspect-[4/3]">
                      <img src={src} alt="Instalaciones AREVA" className="h-full w-full object-cover" loading="lazy" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="rounded-2xl overflow-hidden ring-1 ring-slate-200/70 shadow-soft">
              <iframe
                title="Mapa - Centro Médico AREVA"
                className="w-full h-full min-h-[300px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={googleMapsEmbedSrc}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={googleMapsDirectionsLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brandTeal px-7 py-3.5 text-sm font-semibold text-white hover:bg-brandBlue transition"
            >
              <MapPin className="h-4 w-4" />
              Cómo llegar
            </a>
            <a
              href={ctaLinks.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white ring-1 ring-slate-200/80 px-7 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
