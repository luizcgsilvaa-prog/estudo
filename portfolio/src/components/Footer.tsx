import { personalInfo } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-mono text-sm text-gradient font-semibold">&lt;dev /&gt;</span>
        <p className="text-xs text-white/20">
          &copy; {new Date().getFullYear()} {personalInfo.name}. Feito com React & Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
