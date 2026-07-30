import { motion } from 'framer-motion'
import { ShieldCheck, Handshake } from 'lucide-react'

import infordpLogo from '../assets/Testimonios/INFORDP.jfif'
import iestpChocanLogo from '../assets/Testimonios/IESTP.jfif'

function PartnerCard({
  logoSrc,
  logoAlt,
  title,
  subtitle,
  description,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl bg-white ring-1 ring-slate-200/70 shadow-soft p-5 sm:p-6"
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="relative w-full">
          <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-brandTeal/10 via-white to-brandBlue/10" aria-hidden="true" />
          <div className="relative rounded-2xl bg-white/70 ring-1 ring-slate-200/70 p-4">
            <img
              src={logoSrc}
              alt={logoAlt}
              className="mx-auto w-full max-w-[200px] h-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <div className="text-base sm:text-lg font-semibold text-slate-900">{title}</div>
          <div className="mt-1 text-xs sm:text-sm font-semibold text-brandTeal">{subtitle}</div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

export default function ConfianEnNosotros() {
  return (
    <section className="py-12 sm:py-16 bg-white" aria-label="Confían en nosotros">
      <div className="px-6 sm:px-10 lg:px-16 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">Confían en nosotros</h2>
          <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
            En AREVA creemos en la importancia de construir alianzas estratégicas que impulsen el desarrollo profesional y fortalezcan la calidad de nuestros servicios.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          <PartnerCard
            logoSrc={infordpLogo}
            logoAlt="Instituto de Formación y Desarrollo Profesional INFORDP"
            title="INFORDP"
            subtitle="Instituto de Formación y Desarrollo Profesional"
            description="Institución orientada a la formación y desarrollo profesional, promoviendo la capacitación y fortalecimiento de competencias para el crecimiento académico y laboral."
          />

          <PartnerCard
            logoSrc={iestpChocanLogo}
            logoAlt="Instituto de Educación Superior Tecnológico de Chocán"
            title="Tecnológico de Chocán"
            subtitle="Instituto de Educación Superior Tecnológico"
            description="Institución dedicada a la formación técnica profesional, comprometida con preparar profesionales capaces de responder a las necesidades actuales del entorno."
          />
        </div>

        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
          {[ShieldCheck, Handshake].map((Icon, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 rounded-full bg-slate-50 ring-1 ring-slate-200/70 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              <Icon className="h-4 w-4 text-brandTeal" aria-hidden="true" />
              Alianzas institucionales
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


