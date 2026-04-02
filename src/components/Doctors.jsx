import { useRef, useState, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const doctors = [
  {
    name: 'Dra. Mariana Carvalho',
    specialty: 'Radiologista',
    crm: 'CRM 12345/GO',
    experience: '12 anos de experiência',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&h=720&auto=format&fit=crop&crop=face',
    featured: true,
  },
  {
    name: 'Dr. Eduardo Fonseca',
    specialty: 'Neurologista',
    crm: 'CRM 23456/GO',
    experience: '18 anos de experiência',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&h=720&auto=format&fit=crop&crop=face',
    featured: false,
  },
  {
    name: 'Dra. Fernanda Reis',
    specialty: 'Ultrassonografia',
    crm: 'CRM 34567/GO',
    experience: '9 anos de experiência',
    image: 'https://images.unsplash.com/photo-1594824432258-fdb671a5c604?q=80&w=600&h=720&auto=format&fit=crop&crop=face',
    featured: false,
  },
  {
    name: 'Dr. Rafael Torres',
    specialty: 'Tomografia',
    crm: 'CRM 45678/GO',
    experience: '15 anos de experiência',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&h=720&auto=format&fit=crop&crop=face',
    featured: false,
  },
  {
    name: 'Dra. Carolina Duarte',
    specialty: 'Cardiologista',
    crm: 'CRM 56789/GO',
    experience: '11 anos de experiência',
    image: 'https://images.unsplash.com/photo-1651008376811-b92429713e2d?q=80&w=600&h=720&auto=format&fit=crop&crop=face',
    featured: false,
  },
]

// Custom easing: ease-in-out-cubic
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export default function Doctors() {
  const trackRef = useRef(null)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState(0)
  const animFrameRef = useRef(null)

  const CARD_WIDTH = 300
  const CARD_GAP = 24
  const DURATION = 520 // ms

  const scrollTo = useCallback((index) => {
    const clamped = Math.max(0, Math.min(index, doctors.length - 1))
    setActiveIndex(clamped)
    const el = trackRef.current
    if (!el) return

    // Cancel any running animation
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)

    const start = el.scrollLeft
    const target = clamped * (CARD_WIDTH + CARD_GAP)
    const delta = target - start
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / DURATION, 1)
      el.scrollLeft = start + delta * easeInOutCubic(progress)
      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(tick)
      }
    }

    animFrameRef.current = requestAnimationFrame(tick)
  }, [])

  return (
    <section
      id="equipe"
      ref={sectionRef}
      className="py-28 overflow-hidden"
      style={{ background: '#F8F5EF' }}
    >
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{
                background: 'rgba(139,107,71,0.1)',
                border: '1px solid rgba(139,107,71,0.2)',
                color: '#8B6B47',
              }}
            >
              Nossa Equipe
            </span>
            <h2
              className="text-4xl md:text-5xl font-black tracking-tight leading-tight"
              style={{ color: '#2D1F14' }}
            >
              Especialistas que fazem a{' '}
              <span className="gradient-text-brown">diferença</span>.
            </h2>
          </motion.div>

          {/* Navigation arrows */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <button
              onClick={() => scrollTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="w-12 h-12 rounded-full flex items-center justify-center border transition-all
                         hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                borderColor: '#E2D8CC',
                color: '#8B7B6A',
                background: '#fff',
              }}
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => scrollTo(activeIndex + 1)}
              disabled={activeIndex === doctors.length - 1}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all
                         hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                background: 'linear-gradient(135deg, #C9A06A, #8B6B47)',
                color: '#fff',
                boxShadow: '0 8px 24px rgba(201,160,106,0.35)',
                border: 'none',
              }}
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Carousel track */}
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto pb-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              scrollSnapType: 'x mandatory',
            }}
            onScroll={(e) => {
              // Only update active from touch/drag (not programmatic scroll)
              if (animFrameRef.current) return
              const nearest = Math.round(
                e.currentTarget.scrollLeft / (CARD_WIDTH + CARD_GAP)
              )
              if (nearest !== activeIndex) setActiveIndex(nearest)
            }}
          >
            <style>{`#equipe ::-webkit-scrollbar { display: none; }`}</style>

            {doctors.map((doctor, index) => (
              <motion.div
                key={index}
                onClick={() => scrollTo(index)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex-shrink-0 cursor-pointer"
                style={{ width: CARD_WIDTH, scrollSnapAlign: 'start' }}
              >
                {/* Photo */}
                <div
                  className="relative rounded-3xl overflow-hidden mb-5"
                  style={{
                    height: 370,
                    border: activeIndex === index
                      ? '2px solid #C9A06A'
                      : '2px solid transparent',
                    boxShadow: activeIndex === index
                      ? '0 12px 40px rgba(201,160,106,0.22)'
                      : '0 4px 20px rgba(45,31,20,0.07)',
                    transition: 'border 0.3s, box-shadow 0.3s',
                    background: '#E8E0D4',
                  }}
                >
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  {/* Overlay gradient at bottom */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(45,31,20,0.45) 0%, rgba(45,31,20,0) 55%)',
                    }}
                  />
                  {/* CRM badge */}
                  <span
                    className="absolute bottom-4 left-4 text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: 'rgba(255,255,255,0.18)',
                      backdropFilter: 'blur(10px)',
                      color: '#fff',
                      border: '1px solid rgba(255,255,255,0.3)',
                    }}
                  >
                    {doctor.crm}
                  </span>
                </div>

                {/* Info */}
                <div>
                  <h3
                    className="text-xl font-bold mb-1 leading-snug"
                    style={{ color: '#2D1F14' }}
                  >
                    {doctor.name}
                  </h3>
                  <p
                    className="text-sm font-semibold mb-1"
                    style={{ color: '#C9A06A' }}
                  >
                    {doctor.specialty}
                  </p>
                  <p className="text-xs" style={{ color: '#B0A090' }}>
                    {doctor.experience}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {doctors.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className="rounded-full transition-all"
              style={{
                width: activeIndex === i ? 28 : 8,
                height: 8,
                background: activeIndex === i
                  ? 'linear-gradient(90deg, #C9A06A, #8B6B47)'
                  : '#E2D8CC',
                border: 'none',
                cursor: 'pointer',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
