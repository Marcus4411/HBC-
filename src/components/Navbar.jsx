import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Sermons', href: '#sermons' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-charcoal/95 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-tight group">
          <span className="font-display text-2xl font-bold tracking-wide text-[#F5F5F5] group-hover:text-baby-blue transition-colors duration-300">
            HARVEST
          </span>
          <span className="font-body text-[10px] font-light tracking-[0.35em] text-[#A0A0A0] uppercase">
            Bible Church
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative font-body text-sm font-normal text-[#A0A0A0] hover:text-[#F5F5F5] transition-colors duration-300 py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-baby-blue after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center px-6 py-2.5 border border-baby-blue text-baby-blue text-sm font-body font-medium rounded-sm hover:bg-baby-blue hover:text-charcoal transition-all duration-300"
          >
            Plan a Visit
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 group"
            aria-label="Toggle mobile menu"
          >
            <span className={`block w-6 h-[2px] bg-[#F5F5F5] transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
            <span className={`block w-6 h-[2px] bg-[#F5F5F5] transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-[2px] bg-[#F5F5F5] transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        } bg-charcoal/98 backdrop-blur-lg border-t border-border-dark`}
      >
        <ul className="flex flex-col px-6 py-6 gap-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block font-body text-base text-[#A0A0A0] hover:text-baby-blue transition-colors duration-300 py-2"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center px-6 py-2.5 border border-baby-blue text-baby-blue text-sm font-body font-medium rounded-sm hover:bg-baby-blue hover:text-charcoal transition-all duration-300 mt-2"
            >
              Plan a Visit
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
