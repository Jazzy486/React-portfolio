/**
 * Testimonials.jsx
 * Three-column grid of client review cards representing 20+ Fiverr reviews.
 * Each card has a star rating, quote, author label, and project type.
 */

import { motion } from 'framer-motion'
import { testimonials } from '../data/portfolio'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-bg-secondary">
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Client reviews</p>
          <h2 className="section-heading">What clients say</h2>
          <p className="section-sub">
            A selection from my 20+ five-star reviews on Fiverr.
          </p>
        </motion.div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map(({ text, author, meta }, i) => (
            <motion.div
              key={author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card p-6 flex flex-col gap-4"
            >
              {/* Stars */}
              <span className="text-yellow-400 tracking-widest text-sm">★★★★★</span>

              {/* Quote */}
              <p className="text-sm text-slate-400 leading-relaxed italic flex-1">
                <span className="text-2xl text-accent-purple leading-none align-[-0.4em] mr-1">"</span>
                {text}
              </p>

              {/* Attribution */}
              <div>
                <p className="font-mono text-sm font-medium text-slate-200">{author}</p>
                <p className="text-[11px] text-slate-500">{meta}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
