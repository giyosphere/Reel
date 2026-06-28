import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const yt = (id) => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`

const projects = [
  {
    title: 'Project 01',
    category: 'Video Edit',
    id: '58z1iupcfug',
    thumbnail: yt('58z1iupcfug'),
  },
  {
    title: 'Project 02',
    category: 'Video Edit',
    id: 'YtZBWpLEpA8',
    thumbnail: yt('YtZBWpLEpA8'),
  },
  {
    title: 'Project 03',
    category: 'Video Edit',
    id: 'LBvRkwdtSkQ',
    thumbnail: yt('LBvRkwdtSkQ'),
  },
  {
    title: 'Project 04',
    category: 'Video Edit',
    id: 'lMP0MBI-dZc',
    thumbnail: yt('lMP0MBI-dZc'),
  },
  {
    title: 'Project 05',
    category: 'Video Edit',
    id: 'rqMnB-TE-w4',
    thumbnail: yt('rqMnB-TE-w4'),
  },
]

function VideoModal({ project, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />

        {/* Modal */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl z-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute -top-10 right-0 text-white/70 hover:text-white transition-colors duration-200 flex items-center gap-2 text-xs tracking-widest uppercase"
          >
            Close
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Video title */}
          <div className="mb-3 flex items-center gap-3">
            <span className="text-gold text-xs tracking-[0.3em] uppercase">{project.category}</span>
            <span className="text-white/30 text-xs">·</span>
            <span className="text-white/70 text-sm">{project.title}</span>
          </div>

          {/* YouTube iframe */}
          <div className="aspect-video w-full bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${project.id}?autoplay=1&rel=0&modestbranding=1`}
              title={project.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Gold bottom accent */}
          <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent mt-0" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function ProjectCard({ project, index, onPlay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-60px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative cursor-pointer"
      onClick={() => onPlay(project)}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden aspect-video bg-bg-card">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.src = `https://img.youtube.com/vi/${project.id}/hqdefault.jpg`
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 sm:w-14 sm:h-14 border border-white/60 rounded-full flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-300"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </motion.div>
        </div>

        {/* Gold border on hover */}
        <div className="absolute inset-0 border border-transparent group-hover:border-gold/50 transition-all duration-300" />
      </div>

      {/* Card info */}
      <div className="pt-3 sm:pt-4 pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-text-primary text-sm font-medium group-hover:text-gold transition-colors duration-300 leading-snug">
            {project.title}
          </h3>
          <svg
            className="w-4 h-4 text-text-muted mt-0.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 5v14l11-7z" />
          </svg>
        </div>
        <span className="text-text-muted text-xs tracking-widest uppercase mt-1 block">{project.category}</span>
      </div>
    </motion.article>
  )
}

export default function Work() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: false, margin: '-60px' })
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <section id="work" className="py-16 sm:py-20 lg:py-28 xl:py-36 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section header */}
        <div ref={titleRef} className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14 lg:mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="text-gold text-xs tracking-[0.4em] uppercase mb-4 flex items-center gap-3"
            >
              <span className="w-6 sm:w-8 h-px bg-gold" />
              Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-7xl text-text-primary leading-none"
            >
              SELECTED
              <br />
              <span className="text-gold">WORK</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-muted text-sm max-w-xs leading-relaxed"
          >
            A curated selection of projects spanning brand films, documentaries, music videos, and commercial work.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onPlay={setActiveVideo} />
          ))}
        </div>
      </div>

      {/* Video modal */}
      {activeVideo && (
        <VideoModal project={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </section>
  )
}
