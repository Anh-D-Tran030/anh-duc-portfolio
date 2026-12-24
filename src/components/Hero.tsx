import { motion } from 'framer-motion'
import { BarChart2, Server, Search, Rocket, ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { fadeUp, stagger } from '../utils/animations'
import { resumes } from '../data/resumes'
import type { LucideIcon } from '../types'

interface HeroSkillCard {
  icon: LucideIcon
  title: string
  description: string
}

const skillCards: HeroSkillCard[] = [
  {
    icon: Search,
    title: 'Applied AI',
    description: 'RAG, hybrid retrieval, text-to-SQL, evaluation',
  },
  {
    icon: BarChart2,
    title: 'ML Engineering',
    description: 'PyTorch, LightGBM, drift monitoring',
  },
  {
    icon: Server,
    title: 'Backend',
    description: 'FastAPI, Pydantic v2, SQL, Docker, CI/CD',
  },
  {
    icon: Rocket,
    title: 'CTO @ Vaylo',
    description: 'Construction SaaS, system architecture, MVP deployed',
  },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-[120px] pb-20 z-10"
    >
      <div className="max-w-[1400px] mx-auto w-full px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Eyebrow */}
            <motion.p
              variants={fadeUp}
              className="font-mono text-accent uppercase tracking-[0.12em] text-[13px]"
            >
              Hello, I'm
            </motion.p>

            {/* H1 */}
            <motion.h1
              variants={fadeUp}
              className="font-display font-extrabold text-ink leading-[0.95] tracking-[-0.035em]"
              style={{ fontSize: 'clamp(54px, 7.5vw, 100px)' }}
            >
              Anh Duc
              <br />
              Tran
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="font-display font-semibold text-accent text-[21px] sm:text-[24px] leading-snug tracking-[-0.01em]"
            >
              Applied AI, Machine Learning & Backend
            </motion.p>

            {/* Bio */}
            <motion.p
              variants={fadeUp}
              className="font-sans font-medium text-ink-muted leading-[1.65] text-[17px] max-w-[540px]"
            >
              Bachelor of Artificial Intelligence student at UTS (expected June 2027) and
              Co-Founder & CTO of Vaylo Technologies. I build applied AI systems end to
              end—from retrieval and model serving to the APIs and monitoring that keep them
              reliable.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ink text-surface font-sans font-medium text-base hover:bg-ink/90 transition-colors duration-200"
              >
                View Projects
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              {resumes.map((resume) => (
                <a
                  key={resume.href}
                  href={resume.href}
                  download
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-ink text-ink font-sans font-medium text-base hover:bg-surface2 transition-colors duration-200"
                >
                  <Download size={16} aria-hidden="true" />
                  {resume.label}
                </a>
              ))}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-ink text-ink font-sans font-medium text-base hover:bg-surface2 transition-colors duration-200"
              >
                <Mail size={16} aria-hidden="true" />
                Contact
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            transition={{ delayChildren: 0.15 }}
            className="hidden lg:flex flex-col gap-4"
          >
            {/* 2×2 SkillCard Grid */}
            <div className="grid grid-cols-2 gap-4">
              {skillCards.map(({ icon: Icon, title, description }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="bg-surface rounded-card border border-border p-7 flex flex-col gap-2"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent-light flex items-center justify-center">
                    <Icon size={17} className="text-accent" aria-hidden="true" />
                  </div>
                  <p className="font-display font-bold text-ink text-base leading-tight mt-1">{title}</p>
                  <p className="font-sans font-medium text-ink-muted text-[14px] leading-[1.45]">{description}</p>
                </motion.div>
              ))}
            </div>

            {/* Status Bar */}
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-between bg-surface rounded-full border border-border px-6 py-[14px] text-[13px] font-mono text-ink-muted gap-4"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="relative flex-shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 block" />
                  <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping opacity-60" />
                </span>
                <span className="truncate">Open from November 2026</span>
              </div>
              <span className="text-accent font-medium flex-shrink-0">UTS · AI</span>
              <div className="flex items-center gap-1 flex-shrink-0">
                <MapPin size={12} aria-hidden="true" />
                <span>Sydney, NSW</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Mobile status bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="flex lg:hidden items-center gap-2 mt-8 bg-surface rounded-full border border-border px-5 py-3.5 text-[13px] font-mono text-ink-muted"
        >
          <span className="relative flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 block" />
            <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping opacity-60" />
          </span>
          <span>Open from November 2026 · Sydney, NSW</span>
        </motion.div>
      </div>
    </section>
  )
}
