import { motion } from 'framer-motion'
import { useRef } from 'react'
import secondProfile from '../assets/Second-profile.png'
import { SiDavinciresolve, SiDji, SiCanva, SiAnthropic } from 'react-icons/si'

const PrIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#9999FF">
    <path d="M0 0v24h24V0H0zm4.5 5.5h4.1c2.7 0 4.3 1.5 4.3 4 0 2.7-1.7 4.1-4.4 4.1H6.9v4H4.5V5.5zm2.4 1.9v4.3h1.5c1.3 0 2-.6 2-2.2 0-1.4-.7-2.1-2-2.1H6.9z"/>
  </svg>
)

const CapCutIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M3.5 3.5l4 4-1.5 1.5L2 5l1.5-1.5zM20.5 3.5L19 5l-4-4 1.5-1.5 4 4zM12 8a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4zm-6 9.5L7.5 18l4 4L10 23.5l-4-4zM16.5 18L18 19.5l-4 4-1.5-1.5 4-4z"/>
  </svg>
)

const editingTools = [
  { name: 'Premiere Pro',    icon: <PrIcon /> },
  { name: 'CapCut',          icon: <CapCutIcon /> },
  { name: 'DaVinci Resolve', icon: <SiDavinciresolve className="w-4 h-4" style={{ color: '#F5A623' }} /> },
]
const productionTools = [
  { name: 'DJI Osmo Nano', icon: <SiDji className="w-4 h-4" style={{ color: '#EB0A1E' }} /> },
  { name: 'Canva',         icon: <SiCanva className="w-4 h-4" style={{ color: '#00C4CC' }} /> },
  { name: 'Claude AI',     icon: <SiAnthropic className="w-4 h-4" style={{ color: '#D97706' }} /> },
]

const vp = { once: false, margin: '-80px' }

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 xl:py-36 bg-bg-section relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-64 bg-gold/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-px bg-gold/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-center">
          {/* Left — slides in from left */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={vp}
              transition={{ duration: 0.6 }}
              className="text-gold text-xs tracking-[0.4em] uppercase mb-5 sm:mb-6 flex items-center gap-3"
            >
              <span className="w-6 sm:w-8 h-px bg-gold" />
              About Me
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={vp}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl text-text-primary leading-none mb-6 sm:mb-8"
            >
              STORIES TOLD
              <br />
              <span className="text-gold">FRAME</span> BY FRAME
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={vp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-muted leading-relaxed text-sm mb-5 sm:mb-6"
            >
              I'm an entry-level video editor actively building my career — but I'm not starting from zero. My main editing tools are <span className="text-text-primary font-medium">CapCut</span> and <span className="text-text-primary font-medium">Adobe Premiere Pro</span> for the full cut, then I bring the footage into <span className="text-text-primary font-medium">DaVinci Resolve</span> specifically for color grading. These aren't tools I just picked up in a tutorial — they're part of my everyday creative process.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={vp}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-text-muted leading-relaxed text-sm mb-8 sm:mb-10"
            >
              I also lean into <span className="text-text-primary font-medium">Claude AI</span> for the repetitive parts — auto-cutting, stripping dead air, transcriptions, and captions. I'd rather spend my time on the creative decisions than manual trimming. That's just how modern editing should work.
            </motion.p>

            {/* Tools */}
            <div className="space-y-4">
              <div>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }} viewport={vp}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-text-muted text-xs tracking-[0.3em] uppercase mb-3"
                >Editing Software</motion.p>
                <div className="flex flex-wrap gap-2">
                  {editingTools.map((tool, i) => (
                    <motion.span
                      key={tool.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }} viewport={vp}
                      transition={{ duration: 0.4, delay: 0.45 + i * 0.08 }}
                      className="flex items-center gap-2 text-xs tracking-widest uppercase text-text-muted border border-black/8 px-3 sm:px-4 py-2 hover:border-gold/50 hover:text-gold transition-all duration-300"
                    >
                      {tool.icon}
                      {tool.name}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }} viewport={vp}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="text-text-muted text-xs tracking-[0.3em] uppercase mb-3"
                >Production & AI</motion.p>
                <div className="flex flex-wrap gap-2">
                  {productionTools.map((tool, i) => (
                    <motion.span
                      key={tool.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }} viewport={vp}
                      transition={{ duration: 0.4, delay: 0.65 + i * 0.08 }}
                      className="flex items-center gap-2 text-xs tracking-widest uppercase text-text-muted border border-black/8 px-3 sm:px-4 py-2 hover:border-gold/50 hover:text-gold transition-all duration-300"
                    >
                      {tool.icon}
                      {tool.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right — slides from right + message bubble */}
          <div className="relative">
            <motion.img
              src={secondProfile}
              alt="Profile"
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={vp}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-auto"
            />

            {/* Message bubble — sits on top of image, tail points down to person */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: -10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={vp}
              transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-2 right-4 sm:right-6 max-w-[190px] sm:max-w-[210px] z-10"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative bg-white border border-black/8 shadow-xl px-4 py-3 rounded-2xl rounded-bl-none"
              >
                <p className="text-xs leading-relaxed text-[#0C0C0C]">
                  👋 Hi! I'm <span className="font-semibold text-gold">Geomar Dalaoyan</span>
                </p>
                <p className="text-xs leading-relaxed text-[#6E6E6E] mt-1">
                  Hire me to unlock my full potential ✨
                </p>
                <div className="flex justify-end mt-2 gap-0.5">
                  <div className="w-1 h-1 rounded-full bg-gold" />
                  <div className="w-1 h-1 rounded-full bg-gold" />
                  <div className="w-1 h-1 rounded-full bg-gold/40" />
                </div>

                {/* Tail pointing down-left */}
                <div
                  className="absolute -bottom-[10px] left-0"
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: '0px solid transparent',
                    borderRight: '14px solid transparent',
                    borderTop: '10px solid white',
                  }}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
