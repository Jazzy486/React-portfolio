/**
 * Footer.jsx
 * Simple one-line footer with credit and back-to-top link.
 */

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border-subtle text-center">
      <p className="text-sm text-slate-600">
        Designed &amp; built by{' '}
        <a href="#hero" className="text-accent-violet hover:underline">
          Jahanzaib Bajwa
        </a>{' '}
        · Lahore, Pakistan · {new Date().getFullYear()}
      </p>
    </footer>
  )
}
