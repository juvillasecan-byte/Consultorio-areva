import { ArrowRight, Stethoscope, Baby, Bone, ShieldPlus, Activity, MessageCircle, Brain, Calendar } from 'lucide-react'
import { ctaLinks } from '../ui/ctaLinks'

import imgFisio from '../assets/Servicios/Fisioterapia y Rehabilitación.png'
import imgPrematuros from '../assets/Servicios/Terapia Física en Niños Prematuros.png'
import imgTrauma from '../assets/Servicios/Traumatología.png'
import imgOnco from '../assets/Servicios/Fisioterapia Oncológica.png'
import imgReuma from '../assets/Servicios/Reumatología.jpg'
import imgLenguaje from '../assets/Servicios/Terapia de Lenguaje.png'
import imgTEA from '../assets/Servicios/Terapia Ocupacional (Niños con TEA y TDAH).png'
import imgMED from '../assets/Servicios/Medicina.png'

const iconMap = {
  HeartPulse: Stethoscope,
  Baby,
  Bone,
  ShieldPlus: ShieldPlus,
  Activity,
  MessageCircle,
  Brain,
}

const services = [
  {
    title: 'Fisioterapia y Rehabilitación',
    desc: 'Tratamientos personalizados para recuperar la movilidad, disminuir el dolor y mejorar la calidad de vida mediante técnicas modernas de fisioterapia.',
    tag: 'Recupera tu movilidad',
    icon: 'HeartPulse',
    image: imgFisio,
  },
  {
    title: 'Terapia Física en Niños Prematuros',
    desc: 'Intervención temprana enfocada en estimular el desarrollo motor y favorecer el crecimiento saludable de bebés prematuros.',
    tag: 'Estimulación temprana',
    icon: 'Baby',
    image: imgPrematuros,
  },
  {
    title: 'Traumatología',
    desc: 'Evaluación, tratamiento y rehabilitación de lesiones musculares, articulares y óseas ocasionadas por traumatismos o cirugías.',
    tag: 'Recuperación segura',
    icon: 'Bone',
    image: imgTrauma,
  },
  {
    title: 'Fisioterapia Oncológica',
    desc: 'Atención especializada para pacientes con enfermedades oncológicas, ayudando a mejorar la movilidad, disminuir el dolor y recuperar la funcionalidad durante y después del tratamiento.',
    tag: 'Acompañamiento integral',
    icon: 'ShieldPlus',
    image: imgOnco,
  },
  {
    title: 'Reumatología',
    desc: 'Tratamiento integral para enfermedades reumáticas que afectan articulaciones, músculos y tejidos, buscando aliviar el dolor y mejorar la movilidad.',
    tag: 'Alivio y movimiento',
    icon: 'Activity',
    image: imgReuma,
  },
  {
    title: 'Terapia de Lenguaje',
    desc: 'Evaluación e intervención en dificultades del habla, lenguaje, comunicación y deglución en niños y adultos.',
    tag: 'Comunicación clara',
    icon: 'MessageCircle',
    image: imgLenguaje,
  },
  {
    title: 'Terapia Ocupacional (Niños con TEA y TDAH)',
    desc: 'Programas especializados para desarrollar habilidades motoras, cognitivas, sensoriales y de autonomía en niños con Trastorno del Espectro Autista (TEA) y Trastorno por Déficit de Atención e Hiperactividad (TDAH).',
    tag: 'Autonomía y habilidades',
    icon: 'Brain',
    image: imgTEA,
  },
  {
    title: 'Medicina General',
    desc: 'Atención médica integral para la prevención, diagnóstico y tratamiento de enfermedades comunes, brindando un seguimiento personalizado para el cuidado de tu salud y bienestar.',
    tag: 'Cuidado General',
    icon: 'Brain',
    image: imgMED,
  },
]

export default function Servicios() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[55vh] bg-white overflow-hidden">
        <div className="hidden lg:block absolute right-0 top-0 h-full w-[50%] overflow-hidden rounded-l-[40%]">
          <img
            src="./servicios.jpg"
            alt="Servicios AREVA"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/15" aria-hidden="true" />
        </div>

        <div className="relative z-20 px-6 sm:px-10 lg:px-16 min-h-[55vh] flex items-center">
          <div className="w-full max-w-2xl py-16 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-brandTeal/10 ring-1 ring-brandTeal/20 px-4 py-2 text-sm text-brandTeal font-medium">
              <span className="h-2 w-2 rounded-full bg-brandTeal" aria-hidden="true" />
              Servicios clínicos
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.15]">
              Tratamientos con{" "}
              <span className="text-brandTeal">tecnología</span>
              {" "}y seguimiento
            </h1>

            <p className="text-base md:text-lg text-slate-600 max-w-xl">
              Explora nuestras especialidades. Cada plan se define con una evaluación médica y un acompañamiento continuo.
            </p>
          </div>
        </div>
      </section>

      {/* LISTA DE SERVICIOS */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="px-6 sm:px-10 lg:px-16">
          <div className="flex flex-wrap justify-center gap-6">
            {services.map((s, idx) => {
              const Icon = iconMap[s.icon] || Stethoscope
              return (
                <div
                  key={s.title}
                  className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] min-w-[280px] flex flex-col bg-white rounded-2xl ring-1 ring-slate-200/70 shadow-soft overflow-hidden hover:shadow-primary transition group"
                  data-aos="fade-up"
                  data-aos-delay={idx * 40}
                >
                  <div className="relative overflow-hidden h-56 md:h-64 bg-slate-100">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" aria-hidden="true" />
                    <div className="absolute bottom-3 left-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 ring-1 ring-brandTeal/20 px-3 py-1 text-xs font-semibold text-brandTeal backdrop-blur">
                        <Icon size={12} aria-hidden="true" />
                        {s.tag}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-between p-5 md:p-6">
                    <div>
                      <h2 className="text-base md:text-lg font-semibold text-slate-900">{s.title}</h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-4">{s.desc}</p>
                    </div>

                    <div className="mt-5 flex gap-2">
                      <a
                        href={ctaLinks.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-brandTeal px-3 py-2.5 text-xs font-semibold text-white hover:bg-brandBlue transition"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        Agendar
                      </a>
                      <a
                        href="/contacto"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-white ring-1 ring-slate-200/80 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                      >
                        Info
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
