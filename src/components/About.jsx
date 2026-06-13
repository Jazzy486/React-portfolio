/**
 * About.jsx
 * Two-column layout: personal narrative on the left,
 * categorised skill tags (with hover glow) on the right.
 */

import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">About me</p>
          <h2 className="section-heading">
            Engineer by day.<br />Freelancer by night.
          </h2>
        </motion.div>

        {/* Two-column grid */}
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="space-y-4 text-slate-400 leading-relaxed"
          >
            <p>
              I'm a <span className="text-slate-200 font-medium">Java Software Engineer</span> currently
              at Contour Software, where I build microservices, optimise APIs, and maintain
              enterprise-grade backend systems serving equipment dealers across multiple regions.
            </p>
            <p>
              Parallel to that, I've independently delivered{' '}
              <span className="text-slate-200 font-medium">20+ freelance projects</span> on Fiverr —
              from REST API backends to mobile-first full-stack applications — earning top-rated status
              with consistent 5-star feedback.
            </p>
            <p>
              I hold a{' '}
              <span className="text-slate-200 font-medium">
                BS in Software Engineering from COMSATS University, Lahore
              </span>{' '}
              (2020–2024) and care deeply about writing production-quality, well-tested code that solves
              real problems.
            </p>
          </motion.div>

          {/* Skills grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="space-y-6"
          >
            {skills.map(({ category, tags }) => (
              <div key={category}>
                <span className="section-label !mb-2 block">{category}</span>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className="skill-tag">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
