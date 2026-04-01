import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export default function FloatingWA() {
  const WA_LINK = 'https://wa.me/5500000000000?text=Olá!%20Gostaria%20de%20agendar%20minha%20avaliação%20gratuita%20na%20Pro%20Imagem.'

  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl md:hidden"
      style={{
        background: 'linear-gradient(135deg, #25D366, #128C7E)',
        boxShadow: '0 0 30px rgba(37,211,102,0.4), 0 8px 24px rgba(0,0,0,0.12)',
      }}
      aria-label="Contato via WhatsApp"
    >
      <span
        className="absolute inset-0 rounded-full animate-ping"
        style={{ background: 'rgba(37,211,102,0.25)' }}
      />
      <MessageCircle size={26} className="text-white relative z-10" />
    </motion.a>
  )
}
