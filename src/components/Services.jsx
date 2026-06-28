import { motion } from 'framer-motion'

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Video Editing',
    desc: 'From assembly cut to final delivery. Storytelling-driven editing that keeps your audience locked in from first frame to last.',
    tags: ['Narrative', 'Pacing', 'Transitions'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'Color Grading',
    desc: 'Cinematic color work that sets the mood and elevates the visual identity of your film — from log footage to polished look.',
    tags: ['LUT Design', 'DaVinci', 'Skin Tones'],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Claude Automated Task',
    desc: 'Using Claude AI to speed up the editing pipeline — automated cutting, dead air removal, transcription, and caption generation. Smart tools for faster results.',
    tags: ['Auto Cut', 'Captions', 'Transcription'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-28 xl:py-36 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="mb-10 sm:mb-14 lg:mb-16 max-w-xl">
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs tracking-[0.4em] uppercase mb-5 sm:mb-6 flex items-center gap-3"
          >
            <span className="w-6 sm:w-8 h-px bg-gold" />
            What I Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl text-text-primary leading-none"
          >
            MY
            <br />
            <span className="text-gold">SERVICES</span>
          </motion.h2>
        </div>

        {/* Cards — stagger up from bottom */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="bg-bg-primary p-6 sm:p-8 lg:p-10 group hover:bg-bg-card transition-colors duration-300 relative"
            >
              {/* Top gold line on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="text-gold mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
                {service.icon}
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-text-primary mb-3 sm:mb-4 tracking-wide">
                {service.title}
              </h3>

              <p className="text-text-muted text-sm leading-relaxed mb-6 sm:mb-8">
                {service.desc}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs tracking-widest uppercase text-text-muted border border-black/8 px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
