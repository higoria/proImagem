import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Scan, Brain, Activity, Stethoscope } from 'lucide-react'

const exams = [
  {
    icon: Brain,
    name: 'Ressonância Magnética',
    desc: 'Imagens detalhadas de tecidos moles, cérebro, coluna e articulações.',
    tag: 'Alta resolução',
    color: '#8B6B47',
    bg: 'rgba(139,107,71,0.08)',
  },
  {
    icon: Scan,
    name: 'Tomografia Computadorizada',
    desc: 'Cortes transversais precisos para diagnósticos de estruturas internas.',
    tag: 'Rápido',
    color: '#B08B62',
    bg: 'rgba(176,139,98,0.08)',
  },
  {
    icon: Activity,
    name: 'Ultrassonografia',
    desc: 'Avaliação em tempo real de órgãos abdominais, tireoide e gestação.',
    tag: 'Sem radiação',
    color: '#C9A06A',
    bg: 'rgba(201,160,106,0.08)',
  },
  {
    icon: Stethoscope,
    name: 'Raio-X Digital',
    desc: 'Diagnóstico imediato com mínima dose de radiação e resultado digital.',
    tag: 'Imediato',
    color: '#9B7A55',
    bg: 'rgba(155,122,85,0.08)',
  },
]

function ExamCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = item.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group relative p-6 rounded-2xl overflow-hidden transition-all duration-400 cursor-default"
      style={{
        background: 'rgba(255, 255, 255, 0.80)',
        border: '1px solid rgba(226, 216, 204, 0.8)',
        backdropFilter: 'blur(12px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(45, 31, 20, 0.09)'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
        style={{ background: `${item.color}20`, transform: 'translate(30%, -30%)' }}
      />

      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: item.bg, border: `1px solid ${item.color}25` }}
        >
          <Icon size={22} style={{ color: item.color }} strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-sm mb-1" style={{ color: '#2D1F14' }}>{item.name}</h3>
          <p className="text-xs leading-relaxed" style={{ color: '#8B7B6A' }}>{item.desc}</p>
          <span
            className="inline-block mt-3 text-xs px-2 py-0.5 rounded-full font-medium"
            style={{ background: item.bg, border: `1px solid ${item.color}25`, color: item.color }}
          >
            {item.tag}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="servicos" className="relative py-20 px-6" style={{ background: '#F8F5EF' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: 'rgba(139,107,71,0.1)',
              border: '1px solid rgba(139,107,71,0.2)',
              color: '#8B6B47',
            }}
          >
            Nossos Exames
          </span>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#2D1F14' }}>
            Especialidades que<br />
            <span className="gradient-text-brown">dominamos</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exams.map((item, i) => (
            <ExamCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
