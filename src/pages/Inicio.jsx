import { motion } from 'framer-motion'
import { ctaLinks } from '../ui/ctaLinks'
import { ArrowRight, MapPin, Clock, Phone, MessageCircle, Stethoscope, Heart, Activity, Star } from 'lucide-react'

import ConfianEnNosotros from '../components/ConfianEnNosotros'

import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { useEffect, useRef, useState } from 'react'



import ubi1 from '../assets/ubi 1.jpeg'
import ubi2 from '../assets/ubi 2.jpeg'
import ubi3 from '../assets/ubi 3.jpeg'
import ubi4 from '../assets/ubi 4.jpeg'

import serviciosInicioFisioterapia from '../assets/Servicios-Inicio/Fisioterapia y Rehabilitación.jfif'
import serviciosInicioPrematuros from '../assets/Servicios-Inicio/Terapia Física en Niños Prematuros.jpg'
import serviciosInicioTraumatologia from '../assets/Servicios-Inicio/Traumatología.jfif'
import serviciosInicioOncologica from '../assets/Servicios-Inicio/Fisioterapia Oncológica.jfif'
import serviciosInicioReumatologia from '../assets/Servicios-Inicio/Reumatología.jpg'
import serviciosInicioLenguaje from '../assets/Servicios-Inicio/Terapia de Lenguaje.jfif'
import imgTEA from '../assets/Servicios/Terapia Ocupacional (Niños con TEA y TDAH).png'
import imgMED from '../assets/Servicios/Medicina.png'

import heroImg from '../assets/Servicios-Inicio/Inicial.png'
import logoSrc from '../assets/logo.jpg'

const googleMapsEmbedSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.3830533500977!2d-80.7035079!3d-4.907497200000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9035fb001714b833%3A0x82282a15ba645248!2sCentro%20de%20terapia%20Y%20Rehabilitaci%C3%B3n%20Areva!5e1!3m2!1ses-419!2spe!4v1783741634454!5m2!1ses-419!2spe'
const googleMapsDirectionsLink =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent('Centro de terapia y Rehabilitación Areva')

function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return
        const duration = 2200
        const start = performance.now()

        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setDisplay(Math.round(value * eased))
          if (t < 1) requestAnimationFrame(tick)
        }

        requestAnimationFrame(tick)
        io.disconnect()
      },
      { threshold: 0.3 }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [value])

  const formatted =
    suffix === '+' ? `+${display}` : suffix === '%' ? `${display}%` : `${display}`

  return <span ref={ref}>{formatted}</span>
}

export default function Inicio() {
  return (
    <div>
      {/* HERO */}
      <section className="relative bg-white" aria-label="Presentación">
        {/* Imagen: primero en mobile, semi-ovalada derecha en desktop */}
        <div className="lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-[55%] lg:overflow-hidden lg:rounded-l-[50%] lg:shadow-2xl w-full h-72 sm:h-96">
          <img
            src={heroImg}
            alt="Fisioterapeuta atendiendo a un paciente en AREVA"
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/10" aria-hidden="true" />
        </div>

        {/* Contenedor contenido: debajo de la imagen en mobile */}
        <div className="relative z-20 px-6 sm:px-10 lg:px-16 lg:min-h-screen flex flex-col justify-center">
          <div className="w-full max-w-2xl pt-6 pb-10 lg:pt-24 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 rounded-full bg-brandTeal/10 ring-1 ring-brandTeal/20 px-4 py-2 text-sm text-brandTeal font-medium"
            >
              <span className="h-2 w-2 rounded-full bg-brandTeal" aria-hidden="true" />
              Especialistas certificados
              <span className="text-brandTeal/40">·</span>
              Rehabilitación personalizada
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: 0.06 }}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.2]"
            >
              Recupera tu{" "}
              <span className="text-brandTeal">movilidad</span>
              {" "}y{" "}
              <span className="text-brandTeal">calidad de vida</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: 0.12 }}
              className="max-w-xl text-base md:text-lg leading-relaxed text-slate-600 text-justify"
            >
              En Centro Médico AREVA brindamos tratamientos especializados en medicina física y rehabilitación para ayudarte a recuperar tu bienestar con tecnología moderna y atención personalizada.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: 0.18 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href={ctaLinks.phone}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-brandTeal px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_60px_rgba(10,174,154,0.35)] hover:bg-brandBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTeal transition"
              >
                Agenda tu cita
                <ArrowRight className="h-4 w-4 opacity-90 group-hover:translate-x-0.5 transition" aria-hidden="true" />
              </a>

              <a
                href={ctaLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white ring-1 ring-slate-200/80 px-7 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTeal transition"
              >
                Escríbenos por WhatsApp
                <ArrowRight className="h-4 w-4 opacity-80" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Estadísticas con iconos SVG */}
            <div className="pt-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { Icon: Stethoscope, value: 10, label: 'Años de experiencia', suffix: '+' },
                  { Icon: Heart, value: 1000, label: 'Pacientes recuperados', suffix: '+' },
                  { Icon: Activity, value: 8, label: 'Especialidades', suffix: '' },
                  { Icon: Star, value: 98, label: 'Satisfacción', suffix: '%' },
                ].map((s, idx) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut', delay: 0.06 + idx * 0.03 }}
                    className="rounded-2xl bg-slate-50 ring-1 ring-slate-200/70 px-4 py-4"
                  >
                    <div className="flex items-center gap-2">
                      <s.Icon className="h-5 w-5 text-brandTeal" aria-hidden="true" />
                      <span className="text-xl font-semibold text-slate-900 tabular-nums">
                        <CountUp value={s.value} suffix={s.suffix} />
                      </span>
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-slate-500">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* RESTO DEL HOME */}
      <section
        id="nosotros"
        className="scroll-mt-24 py-28 md:py-36 relative bg-cover bg-center"
        style={{ backgroundImage: "url('./fondoareva.jpg')" }}
      >
        <div className="absolute inset-0 bg-brandTeal/70" aria-hidden="true" />
        <div data-aos="fade-up" className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <img src={logoSrc} alt="Centro Médico AREVA" className="h-16 w-auto mx-auto mb-6 brightness-0 invert" />
          <h2 className="text-2xl md:text-3xl font-semibold text-white">Sobre AREVA</h2>
          <p className="mt-5 text-white/85 leading-relaxed text-base text-justify">
            El Centro Médico de Rehabilitación <span className="font-semibold text-white">AREVA</span> es una institución comprometida con el cuidado integral de la salud y el bienestar de sus pacientes. Nuestro propósito es brindar atención médica especializada y tratamientos de rehabilitación con altos estándares de calidad, apoyándonos en profesionales altamente capacitados, tecnología moderna y un enfoque humano que acompaña a cada paciente durante todo su proceso de recuperación.
          </p>
          <p className="mt-5 text-white/85 leading-relaxed text-base text-justify">
            Atendemos tanto a pacientes particulares como a empresas, ofreciendo soluciones integrales en rehabilitación física, medicina ocupacional y servicios médicos especializados.
          </p>
        </div>
      </section>

      <section id="servicios" className="scroll-mt-24">
        <div className="bg-white px-6 sm:px-10 lg:px-16 pt-20 pb-10">
          <div data-aos="fade-up" className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white ring-1 ring-slate-200/80 px-4 py-2 text-sm text-slate-600 font-medium">
                <span className="h-2 w-2 rounded-full bg-brandTeal" aria-hidden="true" />
                Servicios que acompañan tu recuperación
              </div>
              <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-slate-900">
                Tratamientos pensados para ti
              </h2>
              <p className="mt-3 text-slate-500 max-w-2xl">
                Explora las especialidades más solicitadas. Para conocer todo el detalle, visita la página completa de Servicios.
              </p>
            </div>

            <a
              href="/servicios"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-brandTeal px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-brandBlue transition shrink-0"
            >
              Ver servicios completos
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="bg-white px-6 sm:px-10 lg:px-16 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { titulo: 'Fisioterapia y Rehabilitación', image: serviciosInicioFisioterapia },
              { titulo: 'Terapia Física en Niños Prematuros', image: serviciosInicioPrematuros },
              { titulo: 'Traumatología', image: serviciosInicioTraumatologia },
              { titulo: 'Terapia de Lenguaje', image: serviciosInicioLenguaje },
              { titulo: 'Fisioterapia Oncológica', image: serviciosInicioOncologica },
              { titulo: 'Reumatología', image: serviciosInicioReumatologia },
              { titulo: 'Terapia Ocupacional (Niños con TEA y TDAH)', image: imgTEA },
              { titulo: 'Medicina General', image: imgMED },
            ].map((item, idx) => (
              <a
                key={item.titulo}
                href="/servicios"
                className="group block overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80 shadow-soft transition hover:-translate-y-0.5 hover:shadow-primary"
                data-aos="fade-up"
                data-aos-delay={idx * 40}
                aria-label={`Ver ${item.titulo} en servicios`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.titulo}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-2">
                  <div className="text-sm font-semibold text-slate-900 truncate">{item.titulo}</div>
                  <div className="text-xs font-semibold text-brandTeal flex items-center gap-1 shrink-0">
                    Explorar <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="visitanos" className="scroll-mt-24 py-20 bg-white">
        <div className="px-6 sm:px-10 lg:px-16">

          <div data-aos="fade-up" className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold text-brandTeal">Visítanos</h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              Conoce nuestras instalaciones y encuentra fácilmente cómo llegar. Estamos preparados para brindarte una atención cálida, profesional y personalizada.
            </p>
          </div>

          <div data-aos="fade-up" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <div className="rounded-2xl bg-slate-50 ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-brandTeal shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900">Dirección</div>
                  <div className="mt-0.5 text-xs text-slate-500 truncate">Urb. Jardin Etapa 2, Sullana</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-brandTeal shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">Horario</div>
                  <div className="mt-0.5 text-xs text-slate-500">Lun–Sáb 08:00 am–1:00 pm y 03:00 pm-08:00 pm</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brandTeal shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">Teléfono</div>
                  <div className="mt-0.5 text-xs text-slate-500">{ctaLinks.phone.replace('tel:', '')}</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 ring-1 ring-slate-200/70 p-5">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-brandTeal shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">WhatsApp</div>
                  <div className="mt-0.5 text-xs text-slate-500">Agenda con nosotros</div>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-up" className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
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

          <div data-aos="fade-up" className="flex flex-col sm:flex-row gap-4 justify-center">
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
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white ring-1 ring-slate-200/80 px-7 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Confían en nosotros */}
      <ConfianEnNosotros />

    </div>
  )
}


