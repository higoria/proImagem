import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Scan, Shield, Clock, Star } from 'lucide-react'

const benefits = [
  {
    icon: Scan,
    title: 'Tecnologia de Última Geração',
    desc: 'Equipamentos de alta resolução que garantem imagens com precisão milimétrica para diagnósticos seguros e definitivos.',
    color: '#8B6B47',
    bg: 'rgba(139,107,71,0.08)',
    border: 'rgba(139,107,71,0.15)',
  },
  {
    icon: Shield,
    title: 'Laudos com Segurança Total',
    desc: 'Nossos médicos especialistas revisam cada exame com atenção total. Você recebe um laudo detalhado em tempo recorde.',
    color: '#B08B62',
    bg: 'rgba(176,139,98,0.08)',
    border: 'rgba(176,139,98,0.15)',
  },
  {
    icon: Clock,
    title: 'Resultados em Até 24h',
    desc: 'Processo ágil e sem burocracia. Exames entregues digitalmente para você compartilhar com seu médico a qualquer hora.',
    color: '#C9A06A',
    bg: 'rgba(201,160,106,0.08)',
    border: 'rgba(201,160,106,0.15)',
  },
  {
    icon: Star,
    title: 'Experiência de Excelência',
    desc: 'Ambiente pensado para seu conforto e tranquilidade. Atendimento humanizado do agendamento ao resultado.',
    color: '#9B7A55',
    bg: 'rgba(155,122,85,0.08)',
    border: 'rgba(155,122,85,0.15)',
  },
]

function BenefitCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = item.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group relative p-8 rounded-3xl transition-all duration-500 cursor-default"
      style={{
        background: 'rgba(255, 255, 255, 0.75)',
        border: '1px solid rgba(226, 216, 204, 0.8)',
        backdropFilter: 'blur(12px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 8px 40px rgba(45, 31, 20, 0.10), 0 2px 8px rgba(45, 31, 20, 0.05)'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 30% 30%, ${item.bg} 0%, transparent 70%)` }}
      />

      {/* Icon */}
      <div
        className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
        style={{ background: item.bg, border: `1px solid ${item.border}` }}
      >
        <Icon size={24} style={{ color: item.color }} strokeWidth={1.5} />
      </div>

      <h3 className="text-lg font-semibold mb-3 leading-snug" style={{ color: '#2D1F14' }}>{item.title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: '#8B7B6A' }}>{item.desc}</p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-8 right-8 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(to right, transparent, ${item.color}50, transparent)` }}
      />
    </motion.div>
  )
}

export default function Benefits() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="beneficios" className="relative py-32 px-6" style={{ background: '#F0EBE1' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: 'rgba(139,107,71,0.1)',
              border: '1px solid rgba(139,107,71,0.2)',
              color: '#8B6B47',
            }}
          >
            Por que a Pro Imagem
          </span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{ color: '#2D1F14' }}>
            Diagnóstico preciso é o início<br />
            <span className="gradient-text-brown">de tudo</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((item, i) => (
            <BenefitCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
