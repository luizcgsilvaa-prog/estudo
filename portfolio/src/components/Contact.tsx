import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Github, Linkedin, ArrowUpRight, Send } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

const links = [
  {
    icon: Github,
    label: 'GitHub',
    description: 'Veja meus repositórios',
    value: personalInfo.github.replace('https://', ''),
    href: personalInfo.github,
    gradient: 'from-zinc-500/10 to-zinc-600/10',
    border: 'hover:border-zinc-400/20',
    iconBg: 'bg-zinc-800/60',
    iconColor: 'text-zinc-300',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    description: 'Conecte-se comigo',
    value: personalInfo.linkedin.replace('https://', ''),
    href: personalInfo.linkedin,
    gradient: 'from-blue-500/10 to-blue-600/10',
    border: 'hover:border-blue-400/25',
    iconBg: 'bg-blue-900/40',
    iconColor: 'text-blue-400',
  },
  {
    icon: Mail,
    label: 'Email',
    description: 'Envie uma mensagem',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    gradient: 'from-sky-500/10 to-cyan-500/10',
    border: 'hover:border-sky-400/25',
    iconBg: 'bg-sky-900/40',
    iconColor: 'text-sky-400',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="contact" className="py-32 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(14,165,233,0.04) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sky-400 text-xs font-mono font-medium tracking-[0.3em] uppercase mb-4">
            {'<'} contato {'>'}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Vamos <span className="text-gradient">conversar</span>
          </h2>
          <p className="text-white/30 max-w-md mx-auto text-sm leading-relaxed">
            Estou aberto a novas oportunidades, projetos freelance e colaborações. Não hesite em entrar em contato!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-3xl p-8 sm:p-10 mb-5 text-center relative overflow-hidden shimmer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-sky-500/[0.03] to-violet-500/[0.03]" />
          <div className="relative z-10">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
              className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 border border-white/[0.06] items-center justify-center text-sky-400 mb-6"
            >
              <Send size={22} />
            </motion.div>
            <h3 className="text-xl font-bold text-white mb-2">Tem um projeto em mente?</h3>
            <p className="text-white/35 text-sm mb-6 max-w-xs mx-auto leading-relaxed">
              Adoraria ouvir sobre o seu projeto. Vamos criar algo incrível juntos.
            </p>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-sky-500/20 hover:shadow-sky-500/35 transition-shadow"
            >
              {personalInfo.email}
              <ArrowUpRight size={15} />
            </motion.a>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-3">
          {links.map(({ icon: Icon, label, description, value, href, gradient, border, iconBg, iconColor }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`group relative glass rounded-2xl p-5 flex flex-col gap-3 border border-white/[0.05] ${border} bg-gradient-to-br ${gradient} transition-all duration-300 overflow-hidden`}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className={`w-9 h-9 rounded-xl ${iconBg} border border-white/[0.06] flex items-center justify-center ${iconColor}`}>
                <Icon size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white/50 mb-0.5">{label}</p>
                <p className="text-[11px] text-white/25 mb-1">{description}</p>
                <p className="text-xs text-white/40 truncate group-hover:text-white/70 transition-colors font-mono">{value}</p>
              </div>
              <ArrowUpRight size={13} className="absolute top-4 right-4 text-white/15 group-hover:text-white/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
