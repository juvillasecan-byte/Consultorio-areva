import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AOS from 'aos'
import 'aos/dist/aos.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import ScrollToTop from './routes/ScrollToTop'

import { Suspense, lazy } from 'react'
import logoSrc from './assets/logo.jpg'

const Inicio = lazy(() => import('./pages/Inicio'))
const Nosotros = lazy(() => import('./pages/Nosotros'))
const Servicios = lazy(() => import('./pages/Servicios'))
const CasosExito = lazy(() => import('./pages/CasosExito'))
const EquipoMedico = lazy(() => import('./pages/EquipoMedico'))
const Contacto = lazy(() => import('./pages/Contacto'))


const prefersReducedMotion = () => false


function Loader({ done }) {
  return (
    <motion.div
      className="fixed inset-0 z-[999] bg-white grid place-items-center"
      aria-label="Cargando"
      role="status"
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      style={{ pointerEvents: done ? 'none' : 'auto' }}
    >
      <div className="flex flex-col items-center gap-5">
        <motion.img
          src={logoSrc}
          alt="AREVA"
          className="h-16 w-auto"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.div
          className="w-48 h-1 bg-slate-100 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
        >
          <motion.div
            className="h-full bg-brandTeal rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [doorsOpen, setDoorsOpen] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => {
      setDoorsOpen(true)
      setTimeout(() => setLoading(false), 800)
    }, 900)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    AOS.init({ duration: 650, once: true, offset: 80 })
  }, [])


  return (
    <BrowserRouter>
      <div className="min-h-dvh bg-gradient-to-b from-white via-white to-brandTeal/5"> 



        {loading && <Loader done={doorsOpen} />}

        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-xl focus:bg-white focus:px-3 focus:py-2 focus:ring-2 focus:ring-brandTeal"
        >
          Saltar al contenido
        </a>

        <Navbar />

        <main id="contenido" className="pt-16">
          <ScrollToTop />
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/casos-exito" element={<CasosExito />} />
              <Route path="/equipo-medico" element={<EquipoMedico />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="*" element={<Inicio />} />
            </Routes>
          </Suspense>

        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}


