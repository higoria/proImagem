import { motion } from 'framer-motion'
import { MessageCircle, ChevronDown } from 'lucide-react'


const WA_LINK = 'https://wa.me/5500000000000?text=Olá!%20Gostaria%20de%20agendar%20minha%20avaliação%20gratuita%20na%20Pro%20Imagem.'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

const services = ['Ressonância Magnética', 'Tomografia', 'Ultrassonografia', 'Raio-X Digital']

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: '#F8F5EF' }}>
      {/* Warm gradient background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 65% 40%, rgba(201,160,106,0.14) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(139,107,71,0.08) 0%, transparent 50%), #F8F5EF',
          }}
        />
        {/* Subtle warm grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(139,107,71,1) 1px, transparent 1px), linear-gradient(90deg, rgba(139,107,71,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 md:pt-24 pb-20 w-full flex flex-col md:flex-row items-center justify-between gap-12 md:gap-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          {/* Service tags */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-8">
            {services.map((s) => (
              <span
                key={s}
                className="text-xs px-3 py-1 rounded-full font-medium"
                style={{
                  background: 'rgba(255,255,255,0.8)',
                  border: '1px solid rgba(226,216,204,0.9)',
                  color: '#8B7B6A',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {s}
              </span>
            ))}
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-black leading-[1.0] tracking-tight mb-6"
            style={{ color: '#2D1F14' }}
          >
            Ver com
            <br />
            <span className="gradient-text-brown">clareza</span>
            <br />
            <span className="text-4xl md:text-5xl font-light" style={{ color: '#8B7B6A' }}>
              muda tudo.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg leading-relaxed mb-10 max-w-md"
            style={{ color: '#6B5A4A' }}
          >
            Diagnósticos de imagem de alto padrão que entregam resultados precisos,
            rápidos e confiáveis — para decisões médicas com total segurança.
          </motion.p>

          {/* CTA group */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white"
              style={{
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                boxShadow: '0 0 40px rgba(37,211,102,0.28), 0 16px 32px rgba(0,0,0,0.08)',
              }}
            >
              <MessageCircle size={22} />
              Avaliação Gratuita
            </motion.a>

            <motion.a
              href="#beneficios"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold transition-colors"
              style={{
                background: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(226,216,204,0.9)',
                color: '#5A4030',
                backdropFilter: 'blur(12px)',
              }}
            >
              Saiba mais
              <ChevronDown size={18} />
            </motion.a>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-6 mt-14"
          >
            {[
              { value: '+5k', label: 'pacientes' },
              { value: '98%', label: 'satisfação' },
              { value: '24h', label: 'laudos' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-2xl font-black gradient-text-brown">{s.value}</span>
                <span className="text-xs uppercase tracking-widest" style={{ color: '#B0A090' }}>{s.label}</span>
                {i < 2 && <div className="w-px h-6 ml-2" style={{ background: '#E2D8CC' }} />}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* 3D Doctor Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-[45%] flex justify-center mt-6 md:mt-0 pointer-events-none relative z-0"
        >
          <motion.img
            src="/doctor3d.png"
            alt="Doutor 3D"
            className="w-[75%] sm:w-[60%] md:w-full max-w-[320px] md:max-w-lg object-contain"
            style={{ filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.15))' }}
            animate={{ y: [-15, 15, -15] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} style={{ color: '#C4B4A4' }} />
        </motion.div>
      </motion.div>
    </section>
  )
}
