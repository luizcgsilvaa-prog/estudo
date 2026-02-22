import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Cpu, Wrench } from 'lucide-react'
import { personalInfo, skillGroups } from '../data/portfolio'

const categoryIcon: Record<string, React.ReactNode> = {
  Frontend: <Code2 size={15} />,
  Backend: <Cpu size={15} />,
  Ferramentas: <Wrench size={15} />,
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 20 } },
}

const slideLeft = {
  hidden: { opacity: 0, x: -40, filter: 'blur(8px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const slideRight = {
  hidden: { opacity: 0, x: 40, filter: 'blur(8px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

const stats = [
  { value: '3+', label: 'Anos de experiência' },
  { value: '20+', label: 'Projetos entregues' },
  { value: '100%', label: 'Dedicação' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="about" className="py-32 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-px h-96 bg-gradient-to-b from-transparent via-white/[0.04] to-transparent -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-px h-96 bg-gradient-to-b from-transparent via-white/[0.04] to-transparent -translate-y-1/2" />
      </div>

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-20"
        >
          <motion.span
            className="inline-block text-sky-400 text-xs font-mono font-medium tracking-[0.3em] uppercase mb-4"
            animate={inView ? { opacity: [0, 1], y: [10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            {'<'} sobre mim {'>'}
          </motion.span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            Quem sou <span className="text-gradient">eu</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-8 space-y-6 shimmer relative overflow-hidden">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-violet-600 flex items-center justify-center text-2xl font-black text-white">
                    LC
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-[#060608] flex items-center justify-center">
                    <span className="text-[8px]">✓</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{personalInfo.name}</h3>
                  <p className="text-sky-400 text-sm">{personalInfo.role}</p>
                </div>
              </div>

              <p className="text-white/45 leading-relaxed text-sm">{personalInfo.bio}</p>
              <p className="text-white/45 leading-relaxed text-sm">
                Estou sempre em busca de novos desafios e oportunidades de aprendizado. Acredito que a tecnologia é uma ferramenta poderosa para resolver problemas reais e criar impacto positivo.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {['Trabalho em equipe', 'Clean Code', 'Aprendizado contínuo', 'Atenção a detalhes'].map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.07, type: 'spring', stiffness: 300 }}
                    className="px-3 py-1 rounded-full text-xs border border-white/[0.07] text-white/35 hover:text-white/70 hover:border-sky-500/30 transition-all cursor-default"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {stats.map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  className="glass rounded-xl p-4 text-center glass-hover"
                >
                  <div className="text-2xl font-black text-gradient mb-1">{value}</div>
                  <div className="text-[10px] text-white/30 leading-tight">{label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-4"
          >
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + gi * 0.15, duration: 0.5 }}
                className="glass rounded-2xl p-6 glass-hover group"
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-sky-400">{categoryIcon[group.category]}</span>
                  <h4 className="text-xs font-semibold text-white/40 uppercase tracking-[0.2em]">{group.category}</h4>
                </div>
                <motion.div
                  className="flex flex-wrap gap-2"
                  variants={container}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                >
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      variants={item}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="px-3.5 py-1.5 rounded-lg text-sm text-white/60 hover:text-white bg-white/[0.03] hover:bg-sky-500/10 border border-white/[0.06] hover:border-sky-500/25 transition-all cursor-default font-medium"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
