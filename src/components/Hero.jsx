/**
 * Hero.jsx
 * Full-viewport hero with grid background, radial glow, animated badge,
 * dual-expertise headline, and CTA buttons.
 */

import { motion } from 'framer-motion'

// Fade-up animation variant reused across children
const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 24 },
  animate:   { opacity: 1, y: 0  },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 text-center overflow-hidden"
    >
      {/* Subtle grid background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div
        aria-hidden
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(ellipse, rgba(124,106,247,0.12), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Animated availability badge */}
        <motion.div
          {...fadeUp(0)}
          className="inline-flex items-center gap-2 bg-bg-tertiary border border-border-muted rounded-full px-4 py-1.5 font-mono text-xs text-accent-violet mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-mint animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.1)}
          className="text-4xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6"
        >
          Backend Engineer.<br />
          <span className="gradient-text">Freelance Builder.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          {...fadeUp(0.2)}
          className="text-slate-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10"
        >
          I craft scalable microservices and clean REST APIs using{' '}
          <span className="text-accent-mint font-medium">Java &amp; Spring Boot</span> — and
          ship full-stack client projects with precision.{' '}
          <span className="text-slate-300"><br></br>2+ Years Enterprise · 20+ Five-Star Projects.</span>
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          {...fadeUp(0.3)}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact"  className="btn-secondary">Let's Work Together</a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 font-mono text-[11px] animate-float"
      >
        <span>scroll</span>
        <span
          className="w-px h-10 block"
          style={{ background: 'linear-gradient(to bottom, #7c6af7, transparent)' }}
        />
      </div>
    </section>
  )
}
