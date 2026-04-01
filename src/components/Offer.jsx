import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MessageCircle, AlertTriangle, CheckCircle } from 'lucide-react'

const WA_LINK = 'https://wa.me/5500000000000?text=Olá!%20Gostaria%20de%20agendar%20minha%20avaliação%20gratuita%20na%20Pro%20Imagem.'

const includes = [
  'Consulta de orientação com especialista',
  'Análise do histórico clínico',
  'Indicação personalizada de exames',
  'Orientação sobre cobertura de planos',
  'Agendamento prioritário garantido',
]

export default function Offer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="oferta" className="relative py-32 px-6 overflow-hidden" style={{ background: '#F8F5EF' }}>
      {/* Warm background bloom */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201,160,106,0.12) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          {/* Top badge */}
          <div className="text-center mb-10">
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{
                background: 'rgba(139,107,71,0.1)',
                border: '1px solid rgba(139,107,71,0.2)',
                color: '#8B6B47',
              }}
            >
              Oferta Exclusiva
            </span>
          </div>

          {/* Main card */}
          <div
            className="relative rounded-[32px] p-[1px]"
            style={{
              background: 'linear-gradient(135deg, rgba(201,160,106,0.5) 0%, rgba(226,216,204,0.4) 50%, rgba(176,139,98,0.4) 100%)',
            }}
          >
            <div
              className="rounded-[30px] p-10 md:p-16"
              style={{ background: 'rgba(255, 253, 250, 0.97)' }}
            >
              {/* Headline */}
              <div className="text-center mb-10">
                <h2
                  className="text-4xl md:text-6xl font-black leading-none mb-4"
                  style={{ color: '#2D1F14' }}
                >
                  Avaliação 100%
                  <br />
                  <span className="gradient-text-brown">Gratuita</span>
                </h2>
                <p className="text-lg max-w-xl mx-auto mt-4 leading-relaxed" style={{ color: '#6B5A4A' }}>
                  Descubra qual exame é ideal para você sem pagar nada. Nossos especialistas orientam você do zero.
                </p>
              </div>

              {/* What's included */}
              <div className="grid md:grid-cols-2 gap-3 mb-10">
                {includes.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle size={18} style={{ color: '#8B6B47' }} className="flex-shrink-0" strokeWidth={2} />
                    <span className="text-sm" style={{ color: '#5A4030' }}>{item}</span>
                  </motion.div>
                ))}
              </div>

              {/* Urgency banner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl mb-10"
                style={{
                  background: 'rgba(217, 119, 6, 0.06)',
                  border: '1px solid rgba(217, 119, 6, 0.18)',
                }}
              >
                <AlertTriangle size={18} className="text-amber-600 flex-shrink-0" />
                <p className="text-sm font-medium" style={{ color: '#92400E' }}>
                  <strong>Atenção:</strong> apenas <strong>10 vagas</strong> disponíveis esta semana. Garanta a sua agora.
                </p>
              </motion.div>

              {/* CTA */}
              <div className="text-center">
                <motion.a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-bold text-lg text-white transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #25D366, #128C7E)',
                    boxShadow: '0 0 40px rgba(37,211,102,0.25), 0 16px 40px rgba(0,0,0,0.08)',
                  }}
                >
                  <MessageCircle size={24} />
                  Garantir Minha Avaliação Gratuita
                </motion.a>
                <p className="text-xs mt-4" style={{ color: '#C4B4A4' }}>
                  Sem compromisso · Resposta em minutos · 100% gratuito
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
