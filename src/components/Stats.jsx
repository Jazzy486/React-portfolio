/**
 * Stats.jsx
 * Four key achievement metrics displayed in a responsive grid.
 * Each card lifts on hover and highlights the numeric value.
 */

import { motion } from 'framer-motion'
import { stats } from '../data/portfolio'

export default function Stats() {
  return (
    <section className="py-16 border-y border-border-subtle">
      <div className="section-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card p-6 text-center"
            >
              <p className="font-mono text-4xl font-bold text-white mb-2">
                <span className="text-accent-violet">{value}</span>
              </p>
              <p className="text-slate-400 text-xs leading-snug">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
