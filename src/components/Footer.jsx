import { motion } from 'framer-motion'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer
      className="relative py-16 px-6"
      style={{
        background: '#F8F5EF',
        borderTop: '1px solid rgba(226, 216, 204, 0.8)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black text-white"
                style={{ background: 'linear-gradient(135deg, #8B6B47, #C9A06A)' }}
              >
                P
              </span>
              <span className="font-black text-lg" style={{ color: '#2D1F14' }}>
                PRO<span className="gradient-text-brown ml-1">IMAGEM</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: '#8B7B6A' }}>
              Clínica de Diagnóstico por Imagem com tecnologia de última geração
              e atendimento humanizado.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4 tracking-wide" style={{ color: '#2D1F14' }}>Navegação</h4>
            <ul className="space-y-2.5">
              {[
                ['#beneficios', 'Benefícios'],
                ['#servicos', 'Serviços'],
                ['#depoimentos', 'Depoimentos'],
                ['#oferta', 'Avaliação Gratuita'],
              ].map(([href, label]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm transition-colors"
                    style={{ color: '#8B7B6A' }}
                    onMouseEnter={e => e.target.style.color = '#2D1F14'}
                    onMouseLeave={e => e.target.style.color = '#8B7B6A'}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4 tracking-wide" style={{ color: '#2D1F14' }}>Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={15} style={{ color: '#C9A06A', marginTop: 2 }} className="flex-shrink-0" />
                <span className="text-sm" style={{ color: '#8B7B6A' }}>Rua Exemplo, 123 — Sua Cidade, UF</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} style={{ color: '#C9A06A' }} className="flex-shrink-0" />
                <span className="text-sm" style={{ color: '#8B7B6A' }}>(00) 91234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} style={{ color: '#C9A06A' }} className="flex-shrink-0" />
                <span className="text-sm" style={{ color: '#8B7B6A' }}>contato@proimagem.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(226, 216, 204, 0.6)' }}
        >
          <p className="text-xs" style={{ color: '#C4B4A4' }}>
            © 2025 Pro Imagem. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            {['Política de Privacidade', 'Termos de Uso'].map((label) => (
              <a
                key={label}
                href="#"
                className="text-xs transition-colors"
                style={{ color: '#C4B4A4' }}
                onMouseEnter={e => e.target.style.color = '#8B7B6A'}
                onMouseLeave={e => e.target.style.color = '#C4B4A4'}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
