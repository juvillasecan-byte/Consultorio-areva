import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Calendar, Heart, Activity, MessageCircle, AlertCircle, CheckCircle2, TrendingUp, Stethoscope, Clock, Play, X, ChevronRight } from 'lucide-react'
import { ctaLinks } from '../ui/ctaLinks'

import casoLuisFoto1 from '../assets/Casos_exito/LUIS 1.png'
import casoLuisFoto2 from '../assets/Casos_exito/LUIS 2.png'
import casoArianaFoto1 from '../assets/Casos_exito/ariana.jpeg'
import casoArianaFoto2 from '../assets/Casos_exito/ariana2.png'

import videoAccidente from '../assets/Testimonios/accidente.mp4'
import videoLenguaje from '../assets/Testimonios/lenguaje.mp4'
import videoNino from '../assets/Testimonios/niño.mp4'
import videoNina from '../assets/Testimonios/niña.mp4'
import videoAutismoG1 from '../assets/Testimonios/autismog1.mp4'
import videoNuevo1 from '../assets/Testimonios/nuevo1.mp4'
import videoNuevo2 from '../assets/Testimonios/nuevo2.mp4'

const videos = [
  { id: 't1', desc: 'Rehabilitación por accidente de tránsito', treatmentTime: '6+ semanas', recoveryStatus: 'En progreso', videoSrc: videoAccidente },
  { id: 't3', desc: 'Terapia de lenguaje', treatmentTime: '2+ meses', recoveryStatus: 'Evolución favorable', videoSrc: videoLenguaje },
  { id: 't4', desc: 'Terapia infantil', treatmentTime: '4+ semanas', recoveryStatus: 'En progreso', videoSrc: videoNino },
  { id: 't5', desc: 'Terapia infantil', treatmentTime: '8+ semanas', recoveryStatus: 'Recuperación exitosa', videoSrc: videoNina },
  { id: 't6', desc: 'Terapia infantil especializada', treatmentTime: '6+ semanas', recoveryStatus: 'Evolución favorable', videoSrc: videoAutismoG1 },
  { id: 't7', desc: 'Nuevo video 1', treatmentTime: '', recoveryStatus: '', videoSrc: videoNuevo1 },
  { id: 't8', desc: 'Nuevo video 2', treatmentTime: '', recoveryStatus: '', videoSrc: videoNuevo2 },
]

const casos = [
  {
    id: 'luis', nombre: 'Luis', titulo: 'Fractura de tibia superior',
    descripcion: 'Un accidente de motocicleta no detuvo su camino. Con rehabilitación especializada en AREVA, hoy vuelve a caminar.',
    estado: 'En progreso', antes: casoLuisFoto1, despues: casoLuisFoto2,
    stats: [
      { Icon: AlertCircle, label: 'Fractura de tibia', value: 'Superior operada' },
      { Icon: Calendar, label: 'Tratamiento', value: '6+ semanas' },
      { Icon: Clock, label: 'Estado', value: 'En progreso' },
    ],
    timeline: [
      { icon: AlertCircle, date: 'Día 1', title: 'Accidente y diagnóstico', description: 'Luis sufrió un accidente de motocicleta que le provocó una fractura de tibia superior, requiriendo cirugía inmediata.', image: casoLuisFoto1 },
      { icon: Heart, date: 'Semana 2', title: 'Inicio de rehabilitación', description: 'Ingresó al Centro Médico AREVA para comenzar su proceso de rehabilitación física con un plan personalizado.', image: null },
      { icon: TrendingUp, date: 'Semana 6', title: 'Evolución favorable', description: 'Presenta una disminución importante del dolor y avances significativos en la movilidad de la extremidad afectada.', image: casoLuisFoto2 },
      { icon: CheckCircle2, date: 'Actualidad', title: 'Recuperación en progreso', description: 'Actualmente puede desplazarse con muletas y continúa avanzando satisfactoriamente. El equipo de AREVA continúa acompañando su proceso.', image: null },
    ],
  },
  {
    id: 'ariana', nombre: 'Ariana', titulo: 'Quemadura en pierna',
    descripcion: 'Una recuperación admirable gracias al tratamiento especializado en AREVA. Hoy puede moverse sin ayuda.',
    estado: 'Recuperada', antes: casoArianaFoto2, despues: casoArianaFoto1,
    stats: [
      { Icon: AlertCircle, label: 'Diagnóstico', value: 'Quemadura en pierna' },
      { Icon: Calendar, label: 'Tratamiento', value: '2 meses' },
      { Icon: Clock, label: 'Estado', value: 'Recuperada' },
    ],
    timeline: [
      { icon: AlertCircle, date: 'Día 1', title: 'Lesión y diagnóstico', description: 'Ariana sufrió una quemadura en su pierna que requería tratamiento especializado y rehabilitación inmediata.', image: casoArianaFoto2 },
      { icon: Heart, date: 'Semana 2', title: 'Inicio de rehabilitación', description: 'Comenzó su tratamiento en AREVA con un plan personalizado de rehabilitación y cuidado de la zona afectada.', image: null },
      { icon: TrendingUp, date: 'Mes 1', title: 'Evolución favorable', description: 'Presenta una mejoría notable en la movilidad y reducción del dolor. Responde positivamente al tratamiento.', image: casoArianaFoto1 },
      { icon: CheckCircle2, date: 'Actualidad', title: 'Recuperación completa', description: 'Actualmente puede moverse sin ayuda y ha retomado sus actividades diarias con total normalidad.', image: null },
    ],
  },
]

function VideoCard({ item, index, onClick }) {
  const [thumb, setThumb] = useState(null)

  useEffect(() => {
    let cancelled = false
    const video = document.createElement('video')
    video.src = item.videoSrc
    video.preload = 'auto'
    video.muted = true
    video.playsInline = true
    video.crossOrigin = 'anonymous'

    const timeout = setTimeout(() => {
      try { video.remove() } catch {}
    }, 10000)

    const onLoaded = () => {
      try { video.currentTime = 0.5 } catch {}
    }

    const onSeeked = () => {
      if (cancelled) return
      clearTimeout(timeout)
      try {
        const canvas = document.createElement('canvas')
        canvas.width = video.videoWidth || 640
        canvas.height = video.videoHeight || 480
        const ctx = canvas.getContext('2d')
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
        setThumb(canvas.toDataURL('image/jpeg', 0.7))
      } catch {}
      try { video.remove() } catch {}
    }

    const onError = () => {
      clearTimeout(timeout)
      try { video.remove() } catch {}
    }

    video.addEventListener('loadeddata', onLoaded)
    video.addEventListener('canplay', onLoaded)
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('error', onError)

    return () => {
      cancelled = true
      clearTimeout(timeout)
      video.removeEventListener('loadeddata', onLoaded)
      video.removeEventListener('canplay', onLoaded)
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('error', onError)
      try { video.remove() } catch {}
    }
  }, [item.videoSrc])

  return (
    <motion.button
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onClick={onClick}
      className="group relative flex-shrink-0 w-[180px] h-[320px] md:w-[200px] md:h-[350px] rounded-2xl overflow-hidden ring-1 ring-white/10 bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandTeal text-left"
      aria-label={`Reproducir: ${item.desc}`}
    >
      {thumb ? (
        <img src={thumb} alt={item.desc} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" loading="lazy" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-brandTeal/20 via-slate-800 to-slate-900" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300">
        <div className="h-14 w-14 rounded-full bg-white/20 backdrop-blur-md ring-1 ring-white/30 flex items-center justify-center shadow-[0_0_40px_rgba(10,174,154,0.3)] transition-all duration-300 group-hover:scale-110">
          <Play className="h-6 w-6 text-white fill-current ml-0.5" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4 z-10">
        <p className="text-white font-semibold text-sm leading-tight line-clamp-2">{item.desc}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white ${item.recoveryStatus === 'Recuperación exitosa' ? 'bg-green-500/80' : 'bg-brandTeal/80'}`}>
            {item.recoveryStatus}
          </span>
          <span className="text-white/50 text-[10px] font-medium">{item.treatmentTime}</span>
        </div>
      </div>
    </motion.button>
  )
}

function VideoModal({ item, onClose }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => { try { videoRef.current?.play?.() } catch {} }, 100)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; clearTimeout(t) }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        className="relative z-10 w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.25)] flex flex-col md:flex-row max-h-[90vh]"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full md:w-[45%] flex-shrink-0 bg-slate-900 flex items-center justify-center">
          <video
            ref={videoRef}
            className="w-full h-full object-contain max-h-[40vh] md:max-h-[85vh]"
            preload="none"
            playsInline
            controls
            aria-label={`Video: ${item.desc}`}
          >
            <source src={item.videoSrc} type="video/mp4" />
          </video>
        </div>

        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brandTeal/10 ring-1 ring-brandTeal/20 px-3 py-1 text-[10px] font-bold text-brandTeal uppercase tracking-wider">
                  <Activity className="h-3 w-3" />
                  {item.treatmentTime}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2 leading-tight">{item.desc}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 transition flex-shrink-0"
                aria-label="Cerrar"
              >
                <X className="h-4 w-4 text-slate-500" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-slate-50 rounded-xl px-4 py-3 ring-1 ring-slate-100">
                <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Tratamiento</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5">{item.treatmentTime}</div>
              </div>
              <div className="bg-slate-50 rounded-xl px-4 py-3 ring-1 ring-slate-100">
                <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Estado</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5">{item.recoveryStatus}</div>
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-brandTeal/5 to-brandBlue/5 ring-1 ring-brandTeal/10 p-4">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Sobre esta terapia</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cada tratamiento es personalizado según las necesidades del paciente. Nuestro equipo de especialistas acompaña todo el proceso de recuperación con seguimiento constante.
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100">
            <a
              href={ctaLinks.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brandTeal px-5 py-3 text-sm font-bold text-white shadow-[0_8px_30px_rgba(10,174,154,0.3)] hover:bg-brandBlue hover:shadow-[0_8px_30px_rgba(10,174,154,0.45)] transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              Quiero esta terapia
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function CasoTimelineModal({ caso, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[1000] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      <div className="min-h-screen flex items-start justify-center p-4 sm:p-6 relative pointer-events-none">
        <motion.div
          className="relative z-10 w-full max-w-5xl bg-white rounded-3xl shadow-[0_40px_120px_rgba(0,0,0,0.25)] pointer-events-auto my-6 overflow-hidden"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-6 py-4 bg-white/95 backdrop-blur-md border-b border-slate-100">
            <div className="flex items-center gap-3 min-w-0">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${caso.estado === 'Recuperada' ? 'bg-green-50 ring-1 ring-green-200' : 'bg-brandTeal/10 ring-1 ring-brandTeal/20'}`}>
                {caso.estado === 'Recuperada'
                  ? <CheckCircle2 className="h-5 w-5 text-green-600" />
                  : <Activity className="h-5 w-5 text-brandTeal" />}
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">Recuperación de <span className="text-brandTeal">{caso.nombre}</span></h3>
                <p className="text-xs text-slate-500 truncate">{caso.descripcion}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 transition flex-shrink-0 ml-3"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4 text-slate-500" />
            </button>
          </div>

          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-[42%] p-5 sm:p-6 border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Evolución visual</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl overflow-hidden ring-1 ring-slate-200 relative">
                  <img src={caso.antes} alt="Antes" className="w-full h-40 sm:h-48 object-cover object-[50%_75%]" loading="lazy" />
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-red-500/90 px-2 py-0.5 text-[10px] font-bold text-white">
                    <AlertCircle className="h-2.5 w-2.5" /> Antes
                  </span>
                </div>
                <div className="rounded-xl overflow-hidden ring-1 ring-slate-200 relative">
                  <img src={caso.despues} alt="Después" className="w-full h-40 sm:h-48 object-cover" loading="lazy" />
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-green-500/90 px-2 py-0.5 text-[10px] font-bold text-white">
                    <CheckCircle2 className="h-2.5 w-2.5" /> Después
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4">
                {caso.stats.map((s) => (
                  <div key={s.label} className="bg-white rounded-lg px-2.5 py-2 ring-1 ring-slate-200/70">
                    <div className="text-[9px] font-medium text-slate-400 uppercase">{s.label}</div>
                    <div className="text-xs font-bold text-slate-800 mt-0.5">{s.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-gradient-to-br from-brandTeal/5 to-brandBlue/5 ring-1 ring-brandTeal/10 p-4">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Sobre el caso</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{caso.descripcion}</p>
              </div>
            </div>

            <div className="flex-1 p-5 sm:p-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Línea de tiempo</h4>
              <div className="relative pl-6">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-200" />

                <div className="space-y-5">
                  {caso.timeline.map((step, idx) => {
                    const Icon = step.icon
                    return (
                      <motion.div
                        key={step.title}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.08 }}
                        className="relative"
                      >
                        <div className="absolute -left-6 top-0.5 h-3.5 w-3.5 rounded-full bg-white ring-2 ring-brandTeal/30 z-10" />
                        <div className="absolute -left-6 top-1 h-[7px] w-[7px] rounded-full bg-brandTeal z-10 ml-[2px]" />

                        <span className="text-[10px] font-bold text-brandTeal uppercase tracking-wider">{step.date}</span>
                        <h5 className="text-sm font-bold text-slate-900 mt-0.5">{step.title}</h5>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1">{step.description}</p>

                        {step.image && (
                          <div className="mt-2 rounded-lg overflow-hidden ring-1 ring-slate-200/70 max-w-[200px]">
                            <img src={step.image} alt={step.title} className="w-full h-24 object-cover" loading="lazy" />
                          </div>
                        )}
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}


export default function CasosExito() {
  const [activeCaso, setActiveCaso] = useState(null)
  const [activeVideo, setActiveVideo] = useState(null)
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.addEventListener('scroll', checkScroll, { passive: true })
    checkScroll()
    return () => el.removeEventListener('scroll', checkScroll)
  }, [checkScroll])

  const scroll = (dir) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir * 220, behavior: 'smooth' })
  }

  return (
    <div className="overflow-hidden">

      <section className="relative min-h-[85vh] flex items-center">
        <div className="absolute inset-0">
          <img src="./exito.jpg" alt="Casos de Éxito" className="h-full w-full object-cover" loading="eager" />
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
              Historias reales
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08]"
            >
              Casos de{' '}
              <span className="relative">
                Éxito
                <span className="absolute -bottom-1 left-0 w-full h-1 bg-brandTeal rounded-full" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-5 text-base sm:text-lg text-white/75 max-w-lg leading-relaxed"
            >
              Historias reales de pacientes que recuperaron su calidad de vida gracias a la rehabilitación especializada en AREVA.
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
                Quiero mi evaluación
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>


      <section className="relative py-14 sm:py-16 bg-white">
        <div className="px-5 sm:px-8 lg:px-12">
          <div className="mb-8">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Casos de <span className="text-brandTeal">éxito</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-sm text-slate-500 mt-1"
            >
              Haz clic para ver la línea de tiempo completa
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {casos.map((caso, idx) => (
              <motion.div
                key={caso.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group rounded-2xl overflow-hidden ring-1 ring-slate-200/70 bg-white shadow-[0_2px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] cursor-pointer transition-all duration-300"
                onClick={() => setActiveCaso(caso)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={caso.antes} alt={caso.nombre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold text-white uppercase tracking-wider ${caso.estado === 'Recuperada' ? 'bg-green-500/90' : 'bg-brandTeal/90'}`}>
                      <CheckCircle2 className="h-3 w-3" />
                      {caso.estado}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">{caso.nombre}</h3>
                    <p className="text-sm font-semibold text-brandTeal mt-1">{caso.titulo}</p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{caso.descripcion}</p>

                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {caso.stats.map((s) => (
                      <div key={s.label} className="bg-slate-50 rounded-xl px-3 py-2.5 ring-1 ring-slate-100">
                        <div className="text-[9px] font-medium text-slate-400 uppercase tracking-wider">{s.label}</div>
                        <div className="text-xs font-bold text-slate-800 mt-0.5">{s.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-brandTeal group-hover:text-brandBlue transition-colors">Ver línea de tiempo</span>
                    <div className="h-8 w-8 rounded-lg bg-brandTeal/10 flex items-center justify-center group-hover:bg-brandTeal transition-all">
                      <ChevronRight className="h-4 w-4 text-brandTeal group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <section className="relative py-14 sm:py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl sm:text-3xl font-bold text-slate-900"
              >
                Testimonios en <span className="text-brandTeal">video</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                className="text-sm text-slate-500 mt-1"
              >
                Historias de recuperación y acompañamiento
              </motion.p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scroll(-1)}
                disabled={!canScrollLeft}
                className="h-9 w-9 rounded-xl bg-white ring-1 ring-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:ring-slate-300 transition disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button
                onClick={() => scroll(1)}
                disabled={!canScrollRight}
                className="h-9 w-9 rounded-xl bg-white ring-1 ring-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:ring-slate-300 transition disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {videos.map((v, i) => (
              <div key={v.id} className="snap-start">
                <VideoCard item={v} index={i} onClick={() => setActiveVideo(v)} />
              </div>
            ))}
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
              <Heart className="h-7 w-7 text-brandTeal" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">¿Deseas recuperar tu movilidad?</h2>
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
                Agendar evaluación
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>


      <AnimatePresence>
        {activeCaso && <CasoTimelineModal caso={activeCaso} onClose={() => setActiveCaso(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {activeVideo && <VideoModal item={activeVideo} onClose={() => setActiveVideo(null)} />}
      </AnimatePresence>
    </div>
  )
}
