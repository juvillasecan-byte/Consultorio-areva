import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Star, HeartHandshake, Users, Stethoscope, Activity, CheckCircle2, MapPin } from 'lucide-react'

import { ctaLinks } from '../ui/ctaLinks'

import heroCenterImg from '../assets/Nosotros/lugar.jpeg'
import recepcionImg from '../assets/Nosotros/recepcion.jpeg'
import fisioterapiaImg from '../assets/Nosotros/fisioterapia.jpeg'
import consultorioImg from '../assets/Nosotros/consultorio.jpeg'
import espaciosImg from '../assets/Nosotros/espacios.jpeg'
import fisicaImg from '../assets/Nosotros/fisica.jpeg'
import ocupacionalImg from '../assets/Nosotros/ocupacional.jpeg'
import lenguajeImg from '../assets/Nosotros/lenguaje.jpeg'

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

  return <span ref={ref} className="tabular-nums">{formatted}</span>
}

const stats = [
  { Icon: Users, value: 10, suffix: '+', label: 'Años de experiencia' },
  { Icon: Star, value: 1000, suffix: '+', label: 'Pacientes atendidos' },
  { Icon: HeartHandshake, value: 95, suffix: '%', label: 'Satisfacción' },
  { Icon: Activity, value: 8, suffix: '', label: 'Especialidades' },
]

const valores = [
  { title: 'Misión', body: 'Brindar atención médica especializada y tratamientos de rehabilitación con altos estándares de calidad, acompañando a cada paciente desde la evaluación hasta la recuperación.', Icon: ShieldCheck },
  { title: 'Visión', body: 'Ser un centro de referencia en rehabilitación y servicios especializados, reconocido por su innovación, excelencia médica y compromiso con tu proceso de recuperación.', Icon: Star },
  { title: 'Valores', body: 'Vocación de servicio, responsabilidad, compromiso, ética profesional y calidad humana con respeto por cada paciente.', Icon: HeartHandshake },
]

const galeria = [
  { img: recepcionImg, title: 'Recepción' },
  { img: consultorioImg, title: 'Consultorio' },
  { img: fisioterapiaImg, title: 'Área de fisioterapia' },
  { img: fisicaImg, title: 'Área de Terapia física' },
  { img: ocupacionalImg, title: 'Área de Terapia ocupacional' },
  { img: lenguajeImg, title: 'Área de Terapia de lenguaje' },
]

export default function Nosotros() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="./nosotros.jpg" alt="Centro Médico AREVA" className="h-full w-full object-cover" loading="eager" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-transparent" aria-hidden="true" />

        <div className="relative z-10 px-6 sm:px-10 lg:px-16 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/15 px-4 py-2 text-sm text-white/90 backdrop-blur mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-brandTeal" aria-hidden="true" />
            Centro Médico de Rehabilitación AREVA
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.06 }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.15]"
          >
            Confianza clínica,{" "}
            <span className="text-brandTeal">cuidado humano</span>
            {" "}y recuperación real.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.12 }}
            className="mt-6 text-base md:text-lg text-white/80 max-w-xl"
          >
            Un espacio diseñado para tu recuperación, con profesionales que te acompañan en cada paso.
          </motion.p>
        </div>
      </section>

      {/* INFO + STATS */}
      <section className="py-20 bg-white">
        <div className="px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
                Quiénes somos
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                El Centro Médico de Rehabilitación <span className="font-semibold text-slate-900">AREVA</span> es una institución comprometida con el cuidado integral de la salud y el bienestar de sus pacientes. Nuestro propósito es brindar atención médica especializada y tratamientos de rehabilitación con altos estándares de calidad.
              </p>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Acompañamos tu proceso con un enfoque humano, tecnología moderna y un equipo clínico dedicado.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {[CheckCircle2, Stethoscope, MapPin].map((Icon, i) => (
                  <div key={i} className="inline-flex items-center gap-2 rounded-full bg-brandTeal/10 ring-1 ring-brandTeal/20 px-4 py-2 text-sm font-medium text-brandTeal">
                    <Icon className="h-4 w-4" />
                    {['Atención personalizada', 'Tecnología moderna', 'Equipo especializado'][i]}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="rounded-2xl overflow-hidden ring-1 ring-slate-200/70 shadow-soft"
            >
              <img src={heroCenterImg} alt="Instalaciones AREVA" className="w-full h-[360px] object-cover" loading="lazy" />
            </motion.div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {stats.map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: idx * 0.06 }}
                className="rounded-2xl bg-brandTeal px-5 py-6 text-center"
              >
                <s.Icon className="h-6 w-6 text-white/80 mx-auto" aria-hidden="true" />
                <div className="mt-2 text-3xl font-semibold text-white">
                  <CountUp value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-sm text-white/70">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* MISIÓN VISIÓN VALORES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {valores.map((c, idx) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.06 }}
                className="rounded-2xl bg-slate-50 ring-1 ring-slate-200/70 p-6 hover:shadow-soft transition"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-brandTeal/10 ring-1 ring-brandTeal/20 flex items-center justify-center text-brandTeal">
                    <c.Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{c.title}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{c.body}</p>
              </motion.div>
            ))}
          </div>

          {/* GALERÍA */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-8">Un ambiente pensado para tu recuperación</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {galeria.map((g, idx) => (
                <motion.div
                  key={g.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.06 }}
                  className="group rounded-2xl overflow-hidden ring-1 ring-slate-200/70 bg-white shadow-soft"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={g.img} alt={g.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">{g.title}</span>
                    <span className="text-brandTeal text-sm" aria-hidden="true">↗</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="rounded-2xl bg-gradient-to-br from-brandTeal/10 via-white to-brandBlue/10 ring-1 ring-brandTeal/20 p-8 md:p-10 text-center"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-slate-900">Conoce un espacio pensado para tu recuperación</h3>
            <p className="mt-3 text-slate-600 max-w-xl mx-auto">Diseñamos un plan a tu medida para avanzar con confianza.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a href="/contacto" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brandTeal px-6 py-3 text-sm font-semibold text-white hover:bg-brandBlue transition">
                Solicitar información <ArrowRight className="h-4 w-4" />
              </a>
              <a href={ctaLinks.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white ring-1 ring-slate-200/80 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition">
                Agendar cita <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
