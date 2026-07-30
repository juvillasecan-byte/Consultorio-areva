import { motion } from 'framer-motion'
import { ShieldCheck, Award, Calendar, Star, ArrowRight, MessageCircle, Stethoscope, Brain, HeartPulse, MapPin } from 'lucide-react'
import { ctaLinks } from '../ui/ctaLinks'

import imgTrabajo1 from '../assets/Nosotros/trabajo1.jpg'
import imgTrabajo2 from '../assets/Nosotros/trabajo2.jpg'
import imgTrabajo3 from '../assets/Nosotros/trabajo3.jpg'
import imgTrabajo4 from '../assets/Nosotros/trabajo4.jpg'
import imgTrabajo5 from '../assets/Nosotros/trabajo5.jpg'
import imgTrabajo6 from '../assets/Nosotros/trabajo6.jpg'
import imgTrabajo7 from '../assets/Nosotros/trabajo7.jpg'

const team = [
  {
    name: 'Martha Ronceros',
    role: 'Gerente',
    specialty: 'Coordinación Operativa',
    exp: '5 años',
    desc: 'Gerente del centro médico, encargada de la coordinación operativa y administrativa. Garantiza una experiencia de calidad y cercanía para cada paciente.',
    Icon: Brain,
    accent: 'from-brandTeal to-brandBlue',
  },
  {
    name: 'Mgr. Arelis Vásquez',
    role: 'Magister en Neurodesarrollo',
    specialty: 'Neurodesarrollo',
    exp: '6 años',
    desc: 'Especialista en neurodesarrollo con enfoque integral para mejorar el control motor, la autonomía y la recuperación del movimiento con confianza.',
    Icon: Stethoscope,
    accent: 'from-purple-500 to-purple-700',
  },
  {
    name: 'Lic. Edgar Cachique',
    role: 'Terapia Física',
    specialty: 'Readaptación Deportiva',
    exp: '5 años',
    desc: 'Terapeuta físico especializado en readaptación deportiva. Rehabilitación guiada con objetivos medibles, técnicas basadas en evidencia.',
    Icon: HeartPulse,
    accent: 'from-orange-500 to-red-500',
  },
  {
    name: 'Lic. Maribel Cuba',
    role: 'Terapia Física',
    specialty: 'Rehabilitación Neurológica',
    exp: '4 años',
    desc: 'Terapeuta física con enfoque en rehabilitación motora y neurológica. Acompañamiento personalizado para recuperar movilidad.',
    Icon: Brain,
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Tec. Angie Siancas',
    role: 'Terapia Física',
    specialty: 'Rehabilitación Funcional',
    exp: '3 años',
    desc: 'Técnica en terapia física especializada en ejercicios terapéuticos y rehabilitación funcional para pacientes musculoesqueléticos.',
    Icon: Brain,
    accent: 'from-sky-500 to-blue-600',
  },
]

const gallery = [
  { src: imgTrabajo1, alt: 'Trabajo 1' },
  { src: imgTrabajo2, alt: 'Trabajo 2' },
  { src: imgTrabajo3, alt: 'Trabajo 3' },
  { src: imgTrabajo4, alt: 'Trabajo 4' },
  { src: imgTrabajo5, alt: 'Trabajo 5' },
  { src: imgTrabajo6, alt: 'Trabajo 6' },
  { src: imgTrabajo7, alt: 'Trabajo 7' },
]

export default function EquipoMedico() {
  return (
    <div className="overflow-hidden">

      <section className="relative min-h-[85vh] flex items-center">
        <div className="absolute inset-0">
          <img src="./especialistas.jpg" alt="Equipo médico AREVA" className="h-full w-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
        </div>

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-brandTeal/20 ring-1 ring-brandTeal/30 px-4 py-1.5 text-xs font-bold text-brandTeal uppercase tracking-wider backdrop-blur mb-5"
            >
              <Stethoscope className="h-3.5 w-3.5" />
              Nuestro equipo
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08]"
            >
              Especialistas{' '}
              <span className="text-brandTeal">certificados</span>
              {' '}y cercanos
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-5 text-base sm:text-lg text-white/75 max-w-lg leading-relaxed"
            >
              Profesionales con experiencia clínica, enfoque humano y seguimiento continuo para acompañarte en tu recuperación.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a
                href={ctaLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-brandTeal px-6 py-3 text-sm font-bold text-white shadow-[0_12px_40px_rgba(10,174,154,0.4)] hover:bg-brandBlue hover:shadow-[0_12px_40px_rgba(10,174,154,0.55)] transition-all duration-300"
              >
                <MessageCircle className="h-4 w-4" />
                Agendar cita
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>


      <section className="relative py-10 sm:py-12 bg-gradient-to-b from-slate-50 to-white">
        <div className="px-6 sm:px-10 lg:px-16">
          <div className="mb-8">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Nuestros <span className="text-brandTeal">especialistas</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-sm text-slate-500 mt-1"
            >
              Profesionales con experiencia y vocación para tu recuperación
            </motion.p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {team.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div className="h-full rounded-2xl bg-white ring-1 ring-slate-200/70 shadow-[0_2px_15px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden flex flex-col">

                  <div className={`relative h-32 bg-gradient-to-br ${member.accent} flex items-center justify-center shrink-0`}>
                    <div className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-sm ring-4 ring-white/30 flex items-center justify-center">
                      <member.Icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/25 backdrop-blur-sm px-2 py-0.5 text-[9px] font-bold text-white">
                        <Calendar className="h-2.5 w-2.5" />
                        {member.exp}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-center">
                      <p className="text-[9px] font-bold text-brandTeal uppercase tracking-wider">{member.specialty}</p>
                      <h3 className="text-sm font-bold text-slate-900 mt-1 leading-tight">{member.name}</h3>
                      <p className="text-[10px] text-slate-500 font-medium mt-0.5">{member.role}</p>
                    </div>

                    <p className="text-[11px] text-slate-600 leading-relaxed mt-3 flex-1">{member.desc}</p>

                    <a
                      href={ctaLinks.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-brandTeal/10 ring-1 ring-brandTeal/20 px-3 py-2.5 text-[11px] font-bold text-brandTeal hover:bg-brandTeal hover:text-white transition-all shrink-0"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Consultar
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <section className="relative py-10 sm:py-14 bg-white">
        <div className="px-6 sm:px-10 lg:px-16">
          <div className="mb-8">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Nuestros <span className="text-brandTeal">trabajos</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-sm text-slate-500 mt-1"
            >
              Resultados que hablan por nosotros
            </motion.p>
          </div>

          <div className="flex flex-col md:flex-row gap-3">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full md:w-[45%] flex-shrink-0"
            >
              <div className="relative h-full min-h-[300px] md:min-h-[480px] rounded-2xl overflow-hidden ring-1 ring-slate-200/70 group">
                <img
                  src={gallery[0].src}
                  alt={gallery[0].alt}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
              </div>
            </motion.div>

            <div className="w-full md:w-[55%] grid grid-cols-3 gap-3">
              {gallery.slice(1).map((img, idx) => (
                <motion.div
                  key={img.alt}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className="relative rounded-2xl overflow-hidden ring-1 ring-slate-200/70 group aspect-square"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="relative py-20 sm:py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="px-5 sm:px-8 lg:px-12 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-brandTeal/10 ring-1 ring-brandTeal/20 mb-5">
              <HeartPulse className="h-7 w-7 text-brandTeal" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">¿Quieres agendar una cita?</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-lg mx-auto leading-relaxed">
              Nuestro equipo de especialistas está listo para ayudarte con un tratamiento personalizado.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={ctaLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brandTeal px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_40px_rgba(10,174,154,0.4)] hover:bg-brandBlue transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                Agendar cita
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white ring-1 ring-slate-200/80 px-7 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all"
              >
                <MapPin className="h-4 w-4" />
                Visítanos
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
