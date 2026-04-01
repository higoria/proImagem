import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MessageCircle, ArrowRight } from 'lucide-react'

const WA_LINK = 'https://wa.me/5500000000000?text=Olá!%20Gostaria%20de%20agendar%20minha%20avaliação%20gratuita%20na%20Pro%20Imagem.'

export default function FinalCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-32 px-6 overflow-hidden" style={{ background: '#F0EBE1' }}>
      {/* Warm animated blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'rgba(201,160,106,0.18)' }}
        />
        <motion.div
          animate={{
            x: [0, -25, 0],
            y: [0, 20, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'rgba(139,107,71,0.12)' }}
        />
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="max-w-3xl mx-auto text-center relative"
      >
        <span
          className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
          style={{
            background: 'rgba(139,107,71,0.1)',
            border: '1px solid rgba(139,107,71,0.2)',
            color: '#8B6B47',
          }}
        >
          Dê o primeiro passo
        </span>

        <h2
          className="text-5xl md:text-7xl font-black leading-none mb-6"
          style={{ color: '#2D1F14' }}
        >
          Sua saúde não
          <br />
          <span className="gradient-text">pode esperar</span>
        </h2>

        <p className="text-xl leading-relaxed mb-12 max-w-2xl mx-auto" style={{ color: '#6B5A4A' }}>
          Um diagnóstico preciso transforma decisões. Agende agora sua avaliação
          gratuita e tenha a clareza que você merece.
        </p>

        {/* Main CTA Button */}
        <motion.a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04, y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-4 px-12 py-6 rounded-2xl font-bold text-xl text-white transition-all"
          style={{
            background: 'linear-gradient(135deg, #25D366, #128C7E)',
            boxShadow: '0 0 60px rgba(37,211,102,0.3), 0 24px 48px rgba(0,0,0,0.08)',
          }}
        >
          <MessageCircle size={28} />
          Agendar via WhatsApp
          <ArrowRight size={22} />
        </motion.a>

        <p className="text-sm mt-6" style={{ color: '#C4B4A4' }}>
          Atendimento de segunda a sábado · Das 7h às 19h
        </p>

        {/* Decorative line */}
        <div className="mt-20 flex items-center gap-4">
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #E2D8CC)' }} />
          <span className="text-xs tracking-widest uppercase" style={{ color: '#C4B4A4' }}>Pro Imagem</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #E2D8CC)' }} />
        </div>
      </motion.div>
    </section>
  )
}
