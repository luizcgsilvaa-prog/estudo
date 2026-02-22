import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

const ROLES = ['Desenvolvedor Full Stack', 'Engenheiro de Software', 'Criador de Interfaces', 'Solucionador de Problemas']

function TypewriterRole() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const current = ROLES[roleIndex]
    if (paused) {
      const t = setTimeout(() => { setPaused(false); setDeleting(true) }, 1800)
      return () => clearTimeout(t)
    }
    if (!deleting) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55)
        return () => clearTimeout(t)
      } else {
        setPaused(true)
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28)
        return () => clearTimeout(t)
      } else {
        setDeleting(false)
        setRoleIndex((i) => (i + 1) % ROLES.length)
      }
    }
  }, [displayed, deleting, paused, roleIndex])

  return (
    <span className="text-gradient font-semibold">
      {displayed}
      <span className="animate-blink text-sky-400 ml-0.5">|</span>
    </span>
  )
}

function Particles() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0 ? 'rgba(14,165,233,0.5)' : i % 3 === 1 ? 'rgba(139,92,246,0.4)' : 'rgba(255,255,255,0.2)',
          }}
          animate={{
            y: [0, -Math.random() * 60 - 20, 0],
            x: [0, (Math.random() - 0.5) * 30, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 6 + 5,
            delay: Math.random() * 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

function AuroraBackground() {
  return (
    <div className="absolute inset-0 -z-20 overflow-hidden">
      <div
        className="absolute top-[-30%] left-[-20%] w-[70vw] h-[70vw] rounded-full animate-aurora"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.07) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full animate-aurora"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)', animationDelay: '7s' }}
      />
      <div
        className="absolute top-[40%] right-[20%] w-[40vw] h-[40vw] rounded-full animate-aurora"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.05) 0%, transparent 70%)', animationDelay: '14s' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:72px_72px]" />
    </div>
  )
}

function MagneticButton({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 20 })
  const sy = useSpring(y, { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * 0.3)
    y.set((e.clientY - cy) * 0.3)
  }

  const handleMouseLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const scrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 relative overflow-hidden">
      <AuroraBackground />
      <Particles />

      <motion.div
        className="max-w-4xl mx-auto text-center relative z-10"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass mb-8 text-sm">
          <MapPin size={12} className="text-sky-400" />
          <span className="text-white/40">{personalInfo.location}</span>
          <span className="w-px h-3 bg-white/10" />
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="text-emerald-400 text-xs font-medium">disponível para projetos</span>
        </motion.div>

        <motion.div variants={fadeUp}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-[1.05] mb-3">
            <span className="text-white/90">Olá, sou</span>
          </h1>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-[1.05] mb-6">
            <span className="text-gradient">{personalInfo.name}</span>
          </h1>
        </motion.div>

        <motion.p variants={fadeUp} className="text-xl sm:text-2xl text-white/30 font-light mb-4 h-8">
          <TypewriterRole />
        </motion.p>

        <motion.p variants={fadeUp} className="text-base sm:text-lg text-white/25 max-w-lg mx-auto mb-12 leading-relaxed">
          {personalInfo.bio}
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <MagneticButton
            onClick={scrollToProjects}
            className="group relative px-8 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 text-white font-semibold text-sm overflow-hidden animate-gradient-x shadow-lg shadow-sky-500/25"
          >
            <span className="relative z-10 flex items-center gap-2">
              Ver Projetos
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
            </span>
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </MagneticButton>

          <motion.a
            href={`mailto:${personalInfo.email}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group px-8 py-3.5 rounded-xl glass glass-hover text-white/60 hover:text-white font-medium text-sm transition-colors"
          >
            Entrar em contato
          </motion.a>
        </motion.div>

        <motion.div variants={fadeUp} className="flex items-center justify-center gap-3">
          {[
            { icon: Github, href: personalInfo.github, label: 'GitHub' },
            { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
            { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
          ].map(({ icon: Icon, href, label }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.1, type: 'spring', stiffness: 300 }}
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="w-11 h-11 rounded-xl glass glass-hover flex items-center justify-center text-white/35 hover:text-white transition-colors"
              aria-label={label}
            >
              <Icon size={17} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.span className="text-[10px] text-white/15 uppercase tracking-widest font-mono">scroll</motion.span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-white/15"
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  )
}
