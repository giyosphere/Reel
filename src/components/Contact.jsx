import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import ContactModal from './ContactModal'

export default function Contact() {
  const ref = useRef(null)
  const sectionRef = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-60px' })
  const [modalOpen, setModalOpen] = useState(false)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const ghostX = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <>
      <section ref={sectionRef} id="contact" className="py-16 sm:py-20 lg:py-28 xl:py-36 bg-bg-section relative overflow-hidden">
        {/* Parallax ghost text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <motion.p style={{ x: ghostX }} className="font-display text-[20vw] text-black/[0.04] whitespace-nowrap select-none">
            CONTACT
          </motion.p>
        </div>

        <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative">
          <div className="max-w-2xl mx-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="text-gold text-xs tracking-[0.4em] uppercase mb-5 sm:mb-6 flex items-center justify-center gap-3"
            >
              <span className="w-6 sm:w-8 h-px bg-gold" />
              Get in Touch
              <span className="w-6 sm:w-8 h-px bg-gold" />
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-60px' }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-7xl text-text-primary leading-none mb-6 sm:mb-8"
            >
              LET'S CREATE
              <br />
              <span className="text-gold">SOMETHING</span>
              <br />
              GREAT
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-muted text-sm leading-relaxed mb-8 sm:mb-12"
            >
              Have a project in mind? Whether it's a brand film, a social reel, or a full documentary —
              I'd love to hear about it. Let's make something you're proud of.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <button
                onClick={() => setModalOpen(true)}
                className="group inline-flex items-center justify-center gap-3 bg-gold text-bg-primary text-xs tracking-[0.2em] uppercase font-semibold px-8 sm:px-10 py-4 sm:py-5 hover:bg-gold-light transition-all duration-300 w-full sm:w-auto"
              >
                Send Me an Email
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
