/**
 * Contact.jsx
 * Two-column layout: contact form on the left, social links on the right.
 * Form is UI-only; wire up to EmailJS / Formspree / your own API as needed.
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { socials } from '../data/portfolio'

const inputCls = `
  w-full bg-bg-secondary border border-border-subtle rounded-lg
  px-4 py-3 text-sm text-slate-200 font-sans outline-none
  placeholder:text-slate-600
  focus:border-accent-purple transition-colors duration-200
`

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: Integrate with EmailJS or Formspree
    // e.g. emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', e.target, 'PUBLIC_KEY')
    setSent(true)
  }

  return (
    <section id="contact" className="py-24">
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Get in touch</p>
          <h2 className="section-heading">Let's build something.</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* ── Contact Form ── */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            {sent ? (
              <div className="card p-8 text-center">
                <p className="text-2xl mb-2">✅</p>
                <p className="text-slate-200 font-medium">Message sent!</p>
                <p className="text-sm text-slate-400 mt-1">I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] tracking-widest text-slate-500 uppercase">
                    Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className={inputCls}
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[11px] tracking-widest text-slate-500 uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className={inputCls}
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[11px] tracking-widest text-slate-500 uppercase">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project…"
                    rows={5}
                    required
                    className={`${inputCls} resize-y leading-relaxed`}
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  Send Message →
                </button>
              </>
            )}
          </motion.form>

          {/* ── Social / Contact Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <h3 className="text-lg font-semibold text-white mb-3">
              Open to opportunities
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-8">
              Whether it's a freelance project, a full-time engineering role, or a quick
              consultation — I'd love to hear from you. I respond within 24 hours.
            </p>

            <div className="space-y-3">
              {socials.map(({ label, icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="
                    flex items-center gap-3 p-3.5 rounded-lg text-sm text-slate-400
                    bg-bg-secondary border border-border-subtle
                    hover:border-accent-purple hover:text-accent-violet
                    transition-all duration-200
                  "
                >
                  <span
                    className="w-8 h-8 rounded-md flex items-center justify-center text-sm font-bold text-accent-violet flex-shrink-0"
                    style={{ background: 'var(--accent-glow)' }}
                  >
                    {icon}
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
