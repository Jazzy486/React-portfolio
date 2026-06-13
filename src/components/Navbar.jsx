/**
 * Navbar.jsx
 * Sticky glassmorphism navigation bar with smooth-scroll links.
 */

const NAV_LINKS = [
  { label: 'About',      href: '#about'       },
  { label: 'Experience', href: '#experience'  },
  { label: 'Projects',   href: '#projects'    },
  { label: 'Contact',    href: '#contact'     },
]

export default function Navbar() {
  return (
    <nav className="
      fixed top-0 left-0 right-0 z-50 h-16
      flex items-center justify-between px-6
      bg-bg-primary/70 backdrop-blur-xl
      border-b border-border-subtle
    ">
      {/* Brand */}
      <span className="font-mono text-sm text-accent-violet tracking-wider">
        Jahanzaib Bajwa
      </span>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-20 mr-24 list-none">
        {NAV_LINKS.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              className="text-[13px] text-slate-400 hover:text-slate-100 transition-colors duration-150 tracking-wide"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#contact"
        className="hidden md:inline-flex items-center btn-primary !py-2 !px-4 !text-[13px]"
      >
        Hire me
      </a>

      {/* Mobile: show brand only; full nav can be extended with a hamburger */}
      <a
        href="#contact"
        className="md:hidden btn-primary !py-2 !px-4 !text-[13px]"
      >
        Hire me
      </a>
    </nav>
  )
}
