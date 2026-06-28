import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef } from 'react'
import profileImg from '../assets/PROFILE.png'

const words = ['CINEMATIC', 'EMOTIONAL', 'POWERFUL']

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const rawImageY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const imageY = useSpring(rawImageY, { stiffness: 80, damping: 20 })

  const rawLineY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const lineY = useSpring(rawLineY, { stiffness: 60, damping: 18 })

  const rawOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-bg-primary grain pt-20 sm:pt-24"
    >
      {/* Parallax background accent lines */}
      <motion.div style={{ y: lineY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
      </motion.div>

      {/* Floating label top-right */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{ opacity: rawOpacity }}
        className="absolute top-28 right-6 lg:right-12 text-right hidden md:block"
      >
        <p className="text-text-muted text-xs tracking-[0.3em] uppercase mb-1">Available for</p>
        <p className="text-gold text-xs tracking-[0.3em] uppercase">Freelance Work</p>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-10 lg:gap-16">

          {/* LEFT — Profile image with parallax */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: imageY }}
            className="relative w-56 sm:w-72 lg:w-80 xl:w-96 flex-shrink-0"
          >
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-gold z-10" />
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-gold z-10" />

            <div className="relative overflow-hidden w-full aspect-[3/4]">
              <img
                src={profileImg}
                alt="Profile"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/40 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              className="absolute -bottom-4 left-4 bg-bg-card border border-black/8 px-4 py-2"
            >
              <p className="text-gold text-xs tracking-[0.25em] uppercase font-display text-lg leading-none">Entry Level</p>
              <p className="text-text-muted text-xs tracking-widest">Exp.</p>
            </motion.div>
          </motion.div>

          {/* RIGHT — Text content */}
          <div className="flex flex-col justify-center flex-1 mt-4 lg:mt-0">
            <motion.p
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-gold text-xs tracking-[0.4em] uppercase mb-5 sm:mb-8 flex items-center gap-3"
            >
              <span className="w-6 sm:w-8 h-px bg-gold" />
              Video Editor & Motion Designer
            </motion.p>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.8rem,8vw,7rem)] leading-none tracking-tight text-text-primary"
              >
                I MAKE VIDEOS
              </motion.h1>
            </div>

            <div className="overflow-hidden">
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-baseline gap-2 sm:gap-3 flex-wrap"
              >
                <h1 className="font-display text-[clamp(2.8rem,8vw,7rem)] leading-none tracking-tight text-text-primary">THAT</h1>
                <h1 className="font-display text-[clamp(2.8rem,8vw,7rem)] leading-none tracking-tight text-gold">MOVE</h1>
                <h1 className="font-display text-[clamp(2.8rem,8vw,7rem)] leading-none tracking-tight text-text-primary">PEOPLE</h1>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-wrap gap-2 sm:gap-3 mt-6 sm:mt-8 mb-8 sm:mb-10"
            >
              {words.map((w, i) => (
                <motion.span
                  key={w}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}
                  className="text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-text-muted border border-black/8 px-3 sm:px-4 py-2"
                >
                  {w}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
            >
              <a
                href="#work"
                onClick={(e) => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="group flex items-center justify-center sm:justify-start gap-3 bg-gold text-bg-primary text-xs tracking-[0.2em] uppercase font-semibold px-8 py-4 hover:bg-gold-light transition-all duration-300 w-full sm:w-auto"
              >
                View My Work
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="text-xs tracking-[0.2em] uppercase text-text-muted hover:text-text-primary transition-colors duration-300 flex items-center justify-center sm:justify-start gap-2"
              >
                <span className="w-6 h-px bg-current" />
                Let's Talk
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        style={{ opacity: rawOpacity }}
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-text-muted text-xs tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-6 sm:h-8 bg-gradient-to-b from-gold/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}
