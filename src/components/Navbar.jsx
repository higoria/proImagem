import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'

const WA_LINK = 'https://wa.me/5500000000000?text=Olá!%20Gostaria%20de%20agendar%20minha%20avaliação%20gratuita%20na%20Pro%20Imagem.'

const navLinks = [
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Avaliação', href: '#oferta' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(248, 245, 239, 0.90)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(226, 216, 204, 0.8)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-2 font-black text-xl tracking-tight"
            style={{ color: '#2D1F14' }}
          >
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black text-white"
              style={{
                background: 'linear-gradient(135deg, #8B6B47, #C9A06A)',
                boxShadow: '0 0 16px rgba(201,160,106,0.35)',
              }}
            >
              P
            </span>
            <span style={{ color: '#2D1F14' }}>PRO</span>
            <span className="gradient-text-brown ml-0.5">IMAGEM</span>
          </motion.a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: '#8B7B6A' }}
                onMouseEnter={e => e.target.style.color = '#2D1F14'}
                onMouseLeave={e => e.target.style.color = '#8B7B6A'}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <motion.a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{
              background: 'linear-gradient(135deg, #25D366, #128C7E)',
              boxShadow: '0 0 20px rgba(37,211,102,0.25)',
            }}
          >
            <MessageCircle size={16} />
            Agendar Grátis
          </motion.a>

          {/* Mobile menu btn */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2"
            style={{ color: '#2D1F14' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[72px] left-4 right-4 z-40 rounded-2xl p-6 flex flex-col gap-4"
            style={{
              background: 'rgba(255, 253, 248, 0.97)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(226, 216, 204, 0.8)',
              boxShadow: '0 8px 40px rgba(45, 31, 20, 0.1)',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 font-medium text-sm"
                style={{
                  color: '#5A4030',
                  borderBottom: '1px solid rgba(226, 216, 204, 0.6)',
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white mt-2"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
            >
              <MessageCircle size={16} />
              Agendar Grátis
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
