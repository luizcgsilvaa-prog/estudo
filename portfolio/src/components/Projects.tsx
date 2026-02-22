import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { ExternalLink, Github, Star, Folder } from 'lucide-react'
import { projects } from '../data/portfolio'
import type { Project } from '../data/portfolio'

function SpotlightCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const spotlightX = useTransform(mouseX, (v) => `${v}px`)
  const spotlightY = useTransform(mouseY, (v) => `${v}px`)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      className="group relative glass rounded-2xl p-6 flex flex-col gap-5 overflow-hidden cursor-default"
      style={{ '--x': spotlightX, '--y': spotlightY } as React.CSSProperties}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
        style={{
          background: `radial-gradient(300px circle at var(--x) var(--y), rgba(14,165,233,0.07), transparent 70%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ border: '1px solid', borderImage: 'none', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)' }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/15 flex items-center justify-center text-sky-400/70 flex-shrink-0 group-hover:bg-sky-500/15 transition-colors">
            {project.featured ? <Star size={14} className="fill-amber-400 text-amber-400" /> : <Folder size={14} />}
          </div>
          <h3 className="text-sm font-bold text-white/80 group-hover:text-white transition-colors">
            {project.title}
          </h3>
        </div>
        <div className="flex gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0">
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="w-7 h-7 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={13} />
            </motion.a>
          )}
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="w-7 h-7 rounded-lg glass flex items-center justify-center text-white/40 hover:text-sky-400 transition-colors"
              aria-label="Demo ao vivo"
            >
              <ExternalLink size={13} />
            </motion.a>
          )}
        </div>
      </div>

      <p className="text-xs text-white/35 leading-relaxed flex-1 group-hover:text-white/50 transition-colors">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag, i) => (
          <motion.span
            key={tag}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 + index * 0.06 + i * 0.04 }}
            className="px-2.5 py-1 rounded-md text-[11px] font-mono text-sky-400/60 bg-sky-400/[0.05] border border-sky-400/[0.08] group-hover:border-sky-400/20 group-hover:text-sky-400/90 transition-all"
          >
            {tag}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [filter, setFilter] = useState<'all' | 'featured'>('all')

  const displayed = filter === 'featured' ? projects.filter((p) => p.featured) : projects

  return (
    <section id="projects" className="py-32 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <span className="inline-block text-sky-400 text-xs font-mono font-medium tracking-[0.3em] uppercase mb-4">
            {'<'} portfólio {'>'}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Meus <span className="text-gradient">Projetos</span>
          </h2>
          <p className="text-white/30 max-w-sm mx-auto text-sm leading-relaxed">
            Uma seleção dos projetos que desenvolvi ao longo da minha jornada.
          </p>

          <div className="flex items-center justify-center gap-2 mt-10">
            {(['all', 'featured'] as const).map((f) => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                whileTap={{ scale: 0.95 }}
                className={`relative px-5 py-2 rounded-lg text-sm font-medium transition-colors overflow-hidden ${
                  filter === f ? 'text-white' : 'text-white/35 hover:text-white/60'
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 glass rounded-lg"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {f === 'featured' && <Star size={12} className="fill-amber-400 text-amber-400" />}
                  {f === 'all' ? 'Todos' : 'Destaques'}
                  <span className="text-[10px] text-white/20 font-mono">
                    ({f === 'all' ? projects.length : projects.filter((p) => p.featured).length})
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {displayed.map((project, i) => (
              <SpotlightCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
