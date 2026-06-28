import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const WEB3FORMS_KEY = 'b1491598-8304-4a75-98f6-806bf7fcb7d3'

const EMPTY = { name: '', email: '', subject: '', message: '' }

export default function ContactModal({ open, onClose }) {
  const [fields, setFields] = useState(EMPTY)
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) {
      setTimeout(() => { setFields(EMPTY); setStatus('idle') }, 400)
    }
  }, [open])

  const handleChange = (e) =>
    setFields((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          botcheck: '',
          name: fields.name,
          email: fields.email,
          subject: fields.subject,
          message: fields.message,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
      } else {
        setStatus(data.message || 'Something went wrong.')
      }
    } catch {
      setStatus('Something went wrong.')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-bg-primary border border-black/8 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

            <div className="p-7 sm:p-10">
              {/* Header */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-gold text-xs tracking-[0.4em] uppercase mb-2 flex items-center gap-3">
                    <span className="w-6 h-px bg-gold" />
                    Get in Touch
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl text-text-primary leading-none">
                    SEND A<span className="text-gold"> MESSAGE</span>
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="text-text-muted hover:text-text-primary transition-colors duration-200 p-1 mt-1"
                  aria-label="Close"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 text-center"
                >
                  <div className="w-12 h-12 border border-gold/40 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-display text-2xl text-text-primary mb-2">EMAIL SENT</p>
                  <p className="text-text-muted text-sm">I'll get back to you as soon as possible.</p>
                  <button
                    onClick={onClose}
                    className="mt-8 text-xs tracking-[0.3em] uppercase text-gold hover:text-gold-light transition-colors duration-300"
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={fields.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full bg-bg-card border border-black/8 px-4 py-3 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={fields.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className="w-full bg-bg-card border border-black/8 px-4 py-3 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-2">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={fields.subject}
                      onChange={handleChange}
                      required
                      placeholder="What's this about?"
                      className="w-full bg-bg-card border border-black/8 px-4 py-3 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors duration-200"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-2">Message</label>
                    <textarea
                      name="message"
                      value={fields.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Write your message here..."
                      className="w-full bg-bg-card border border-black/8 px-4 py-3 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors duration-200 resize-none"
                    />
                  </div>

                  {status !== 'idle' && status !== 'sending' && status !== 'success' && (
                    <p className="text-red-500 text-xs tracking-wide">{status}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full bg-gold text-bg-primary text-xs tracking-[0.2em] uppercase font-semibold py-4 hover:bg-gold-light transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-3"
                  >
                    {status === 'sending' ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Email
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
