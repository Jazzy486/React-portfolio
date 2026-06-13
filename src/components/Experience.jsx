/**
 * Experience.jsx
 * Vertical timeline of professional roles with animated reveal.
 * Each card shows period, role, company, and bullet-point highlights.
 */

import { motion } from 'framer-motion'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-bg-secondary">
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Career</p>
          <h2 className="section-heading">Where I've worked</h2>
          <p className="section-sub">
            A timeline of my professional journey — from product ops and game dev to
            enterprise microservices.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-6 border-l border-border-muted space-y-12">
          {experience.map(({ period, role, company, location, bullets }, i) => (
            <motion.div
              key={role}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              {/* Timeline dot */}
              <span className="
                absolute -left-[1.65rem] top-[10px]
                w-3 h-3 rounded-full bg-accent-purple
                border-2 border-bg-primary
              " />

              {/* Card */}
              <div className="card card-glow p-6">
                <p className="font-mono text-[11px] text-accent-mint tracking-widest mb-1">
                  {period}
                </p>
                <h3 className="text-lg font-semibold text-white mb-0.5">{role}</h3>
                <p className="text-sm text-slate-500 mb-5">
                  <span className="text-accent-violet">{company}</span>
                  {' · '}
                  {location}
                </p>

                <ul className="space-y-2.5">
                  {bullets.map((b, j) => (
                    <li key={j} className="tl-bullet">{b}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
