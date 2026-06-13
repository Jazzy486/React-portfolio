/**
 * Projects.jsx
 * Responsive card grid showcasing key projects with hover glow effect.
 * Each card has an emoji icon, name, subtitle, description, and tech stack pills.
 */

import { motion } from 'framer-motion'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Projects</p>
          <h2 className="section-heading">Things I've shipped</h2>
          <p className="section-sub">
            From enterprise dealership systems to booking marketplaces and client
            freelance solutions.
          </p>
        </motion.div>

        {/* Card grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {projects.map(({ emoji, name, subtitle, desc, stack }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card card-glow p-6 flex flex-col gap-4"
            >
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-lg border border-border-muted flex items-center justify-center text-lg flex-shrink-0"
                style={{ background: 'var(--accent-glow)' }}
              >
                {emoji}
              </div>

              {/* Meta */}
              <div>
                <h3 className="text-base font-semibold text-white mb-0.5">{name}</h3>
                <p className="font-mono text-[11px] text-accent-mint">{subtitle}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-400 leading-relaxed flex-1">{desc}</p>

              {/* Stack pills */}
              <div className="flex flex-wrap gap-1.5">
                {stack.map((s) => (
                  <span key={s} className="stack-pill">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
