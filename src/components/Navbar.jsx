import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import HireModal from './HireModal'

const links = ['Work', 'About', 'Services', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hireOpen, setHireOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-bg-primary border-b border-black/8 shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-2xl tracking-widest text-text-primary hover:text-gold transition-colors duration-300"
          >
            REEL<span className="text-gold">.</span>
          </button>

          <ul className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className="text-text-muted hover:text-text-primary text-sm tracking-widest uppercase transition-colors duration-300 relative group"
                >
                  {link}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setHireOpen(true)}
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase border border-gold text-gold px-5 py-2.5 hover:bg-gold hover:text-bg-primary transition-all duration-300"
          >
            Hire Me
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-1"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-text-primary transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px bg-text-primary transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-text-primary transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-bg-primary border-t border-black/8 px-6 pb-6"
          >
            <ul className="flex flex-col gap-4 pt-4">
              {links.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-text-muted hover:text-gold text-sm tracking-widest uppercase transition-colors duration-300 w-full text-left py-2"
                  >
                    {link}
                  </button>
                </li>
              ))}
              <li className="pt-2 border-t border-black/8">
                <button
                  onClick={() => { setMenuOpen(false); setHireOpen(true) }}
                  className="inline-flex items-center gap-2 text-xs tracking-widest uppercase border border-gold text-gold px-5 py-2.5 hover:bg-gold hover:text-bg-primary transition-all duration-300 mt-2"
                >
                  Hire Me
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </motion.nav>

      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </>
  )
}
