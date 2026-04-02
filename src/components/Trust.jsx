import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Cpu, Users, ShieldCheck, Clock, Star } from 'lucide-react'

const credentials = [
  { icon: Award,      label: 'CRM Registrado',       desc: 'Todos os médicos com registro ativo no Conselho Regional de Medicina.' },
  { icon: ShieldCheck, label: 'Especialistas Certificados', desc: 'Equipe com especializações reconhecidas pelas principais sociedades médicas.' },
  { icon: Clock,      label: '+10 Anos de Experiência', desc: 'Profissionais com trajetória sólida em diagnóstico por imagem.' },
]

const equipment = [
  { icon: Cpu,   label: 'Equipamentos de Alta Tesla', desc: 'Ressonâncias de 1,5T e 3,0T para imagens com resolução clínica superior.' },
  { icon: Star,  label: 'Tecnologia de Ponta',        desc: 'Tomógrafos multidetectores e ultrassom com Doppler colorido de última geração.' },
  { icon: Users, label: 'Manutenção Preventiva',      desc: 'Revisão técnica periódica garantindo precisão e segurança em cada exame.' },
]

const steps = [
  { num: '01', title: 'Triagem & Histórico Clínico',       desc: 'Análise detalhada do quadro do paciente para indicar o exame mais adequado.' },
  { num: '02', title: 'Execução com Protocolo Rigoroso',   desc: 'Técnica e parâmetros padronizados para máxima qualidade de imagem.' },
  { num: '03', title: 'Laudo por Especialista Dedicado',   desc: 'Médico radiologista sênior responsável por cada resultado, com revisão dupla.' },
  { num: '04', title: 'Entrega Rápida & Segura',           desc: 'Laudo digital disponível em até 24h, acessível pelo portal do paciente.' },
]

export default function Trust() {
  const topRef  = useRef(null)
  const midRef  = useRef(null)
  const botRef  = useRef(null)
  const topInView = useInView(topRef,  { once: true, margin: '-80px' })
  const midInView = useInView(midRef,  { once: true, margin: '-80px' })
  const botInView = useInView(botRef,  { once: true, margin: '-80px' })

  return (
    <section id="sobre" style={{ background: '#F8F5EF' }}>

      {/* ─── Block 1: Split – doctor photo + text ─────────────────── */}
      <div className="max-w-6xl mx-auto px-6 py-28">
        <div ref={topRef} className="flex flex-col md:flex-row items-center gap-16">

          {/* Left – photo stack */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={topInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative w-full md:w-[48%] flex-shrink-0"
          >
            {/* Main photo */}
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{ height: 500, background: '#E8E0D4' }}
            >
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop"
                alt="Médico especialista Pro Imagem"
                className="w-full h-full object-cover object-center"
              />
              {/* Warm overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(45,31,20,0.3) 0%, transparent 55%)',
                }}
              />
            </div>

            {/* Floating badge – doctor name */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={topInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="absolute -bottom-6 left-6 flex items-center gap-3 px-5 py-3 rounded-2xl"
              style={{
                background: 'rgba(255,253,250,0.96)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(226,216,204,0.9)',
                boxShadow: '0 8px 32px rgba(45,31,20,0.1)',
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #C9A06A, #8B6B47)' }}
              >
                MC
              </div>
              <div>
                <p className="text-sm font-bold" style={{ color: '#2D1F14' }}>Dr. Médico Corporativo</p>
                <p className="text-xs" style={{ color: '#C9A06A' }}>Direção Clínica Médica · CRM 12345/GO</p>
              </div>
            </motion.div>

            {/* Award badge – corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={topInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -top-5 -right-5 w-20 h-20 rounded-2xl flex flex-col items-center justify-center gap-1"
              style={{
                background: 'linear-gradient(135deg, #C9A06A, #8B6B47)',
                boxShadow: '0 8px 24px rgba(201,160,106,0.4)',
              }}
            >
              <Award size={22} color="#fff" />
              <span className="text-[9px] font-bold text-white text-center leading-tight px-1">CFM Certificado</span>
            </motion.div>
          </motion.div>

          {/* Right – text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={topInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex-1"
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
              style={{
                background: 'rgba(139,107,71,0.1)',
                border: '1px solid rgba(139,107,71,0.2)',
                color: '#8B6B47',
              }}
            >
              Nossa Equipe
            </span>

            <h2
              className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-6"
              style={{ color: '#2D1F14' }}
            >
              Profissionais que você pode{' '}
              <span className="gradient-text-brown">confiar</span>.
            </h2>

            <p className="text-lg leading-relaxed mb-8" style={{ color: '#6B5A4A' }}>
              Nossa equipe é formada por médicos radiologistas e especialistas em diagnóstico
              por imagem com formação de excelência e compromisso genuíno com a saúde de cada paciente.
            </p>
            <p className="text-base leading-relaxed mb-10" style={{ color: '#8B7B6A' }}>
              Cada exame é interpretado com rigor técnico e atenção individualizada — porque
              um laudo preciso pode mudar o rumo de um tratamento.
            </p>

            {/* Credential pills */}
            <div className="flex flex-col gap-4">
              {credentials.map(({ icon: Icon, label, desc }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={topInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(201,160,106,0.15)' }}
                  >
                    <Icon size={18} style={{ color: '#C9A06A' }} />
                  </div>
                  <div>
                    <p className="text-sm font-bold mb-0.5" style={{ color: '#2D1F14' }}>{label}</p>
                    <p className="text-xs leading-relaxed" style={{ color: '#8B7B6A' }}>{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── Block 2: Equipment / Technology ─────────────────────── */}
      <div
        className="py-24"
        style={{ background: 'linear-gradient(180deg, #F0EBE1 0%, #F8F5EF 100%)' }}
      >
        <div ref={midRef} className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={midInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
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
              Tecnologia
            </span>
            <h2
              className="text-4xl md:text-5xl font-black tracking-tight"
              style={{ color: '#2D1F14' }}
            >
              Equipamentos que entregam{' '}
              <span className="gradient-text-brown">precisão real</span>.
            </h2>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-8 items-stretch">
            {/* Equipment image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={midInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="w-full md:w-[45%] rounded-3xl overflow-hidden flex-shrink-0"
              style={{ height: 380, background: '#E8E0D4' }}
            >
              <img
                src="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=800&auto=format&fit=crop"
                alt="Equipamento de ressonância magnética"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Equipment cards */}
            <div className="flex-1 flex flex-col gap-5 justify-center">
              {equipment.map(({ icon: Icon, label, desc }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={midInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                  className="flex items-start gap-5 p-6 rounded-2xl group transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.8)',
                    border: '1px solid rgba(226,216,204,0.8)',
                    backdropFilter: 'blur(12px)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(45,31,20,0.08)'
                    e.currentTarget.style.transform = 'translateX(4px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, rgba(201,160,106,0.2), rgba(139,107,71,0.1))' }}
                  >
                    <Icon size={20} style={{ color: '#C9A06A' }} />
                  </div>
                  <div>
                    <p className="text-base font-bold mb-1" style={{ color: '#2D1F14' }}>{label}</p>
                    <p className="text-sm leading-relaxed" style={{ color: '#8B7B6A' }}>{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Block 3: Process steps ───────────────────────────────── */}
      <div ref={botRef} className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={botInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: 'rgba(139,107,71,0.1)',
              border: '1px solid rgba(139,107,71,0.2)',
              color: '#8B6B47',
            }}
          >
            Processo
          </span>
          <h2
            className="text-4xl md:text-5xl font-black tracking-tight"
            style={{ color: '#2D1F14' }}
          >
            Do agendamento ao laudo:{' '}
            <span className="gradient-text-brown">rigor em cada etapa</span>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={botInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
              className="p-8 rounded-3xl transition-all duration-300"
              style={{
                background: i === 1
                  ? 'linear-gradient(135deg, #2D1F14, #5A3A20)'
                  : 'rgba(255,255,255,0.85)',
                border: i === 1 ? 'none' : '1px solid rgba(226,216,204,0.7)',
                boxShadow: i === 1
                  ? '0 16px 48px rgba(45,31,20,0.18)'
                  : '0 2px 20px rgba(45,31,20,0.05)',
              }}
            >
              <span
                className="text-5xl font-black mb-4 block leading-none"
                style={{ color: i === 1 ? 'rgba(201,160,106,0.4)' : 'rgba(201,160,106,0.25)' }}
              >
                {step.num}
              </span>
              <h3
                className="text-lg font-bold mb-2"
                style={{ color: i === 1 ? '#FFF8F0' : '#2D1F14' }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: i === 1 ? 'rgba(255,248,240,0.65)' : '#8B7B6A' }}
              >
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  )
}
