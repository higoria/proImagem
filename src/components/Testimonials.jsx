import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ana Caroline S.',
    role: 'Paciente desde 2023',
    initials: 'AC',
    rating: 5,
    text: 'Fiz minha ressonância magnética e fiquei impressionada com a qualidade do atendimento. O laudo chegou no dia seguinte, detalhado e claro. Recomendo de olhos fechados.',
    color: '#8B6B47',
    avatarBg: 'linear-gradient(135deg, #8B6B47, #C9A06A)',
  },
  {
    name: 'Roberto Menezes',
    role: 'Paciente indicado pelo neurologista',
    initials: 'RM',
    rating: 5,
    text: 'Meu médico indicou a Pro Imagem pela qualidade dos laudos. Vim fazer tomografia e a experiência foi incrível — ambiente acolhedor, equipe atenciosa e resultado rápido.',
    color: '#B08B62',
    avatarBg: 'linear-gradient(135deg, #B08B62, #D4B080)',
  },
  {
    name: 'Fernanda Lima',
    role: 'Paciente regular',
    initials: 'FL',
    rating: 5,
    text: 'Faço exames aqui há dois anos. A diferença está nos detalhes: agendamento fácil, pontualidade, equipamentos modernos e uma equipe que realmente se importa com você.',
    color: '#9B7A55',
    avatarBg: 'linear-gradient(135deg, #9B7A55, #C4956A)',
  },
]

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-amber-500 text-amber-500" />
      ))}
    </div>
  )
}

function TestimonialCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.65, delay: index * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group relative p-8 rounded-3xl transition-all duration-500"
      style={{
        background: 'rgba(255, 255, 255, 0.82)',
        border: '1px solid rgba(226, 216, 204, 0.8)',
        backdropFilter: 'blur(12px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 10px 40px rgba(45, 31, 20, 0.09)'
        e.currentTarget.style.transform = 'translateY(-3px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Quote icon */}
      <div
        className="absolute top-6 right-6 transition-opacity"
        style={{ color: item.color, opacity: 0.08 }}
      >
        <Quote size={48} />
      </div>

      <Stars count={item.rating} />

      <p className="text-sm leading-relaxed mb-8 relative" style={{ color: '#5A4030' }}>"{item.text}"</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
          style={{ background: item.avatarBg }}
        >
          {item.initials}
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: '#2D1F14' }}>{item.name}</p>
          <p className="text-xs" style={{ color: '#B0A090' }}>{item.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="depoimentos" className="relative py-32 px-6" style={{ background: '#F0EBE1' }}>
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
            Prova Social
          </span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{ color: '#2D1F14' }}>
            Quem confia na<br />
            <span className="gradient-text-brown">Pro Imagem</span>
          </h2>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-10">
            {[
              { value: '+5.000', label: 'Pacientes atendidos' },
              { value: '98%', label: 'Satisfação' },
              { value: '24h', label: 'Entrega do laudo' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold gradient-text-brown">{stat.value}</div>
                <div className="text-xs mt-1" style={{ color: '#B0A090' }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((item, i) => (
            <TestimonialCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
