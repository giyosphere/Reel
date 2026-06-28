import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const WEB3FORMS_KEY = 'b1491598-8304-4a75-98f6-806bf7fcb7d3'

const PROJECT_TYPES = [
  'Short Film / Vlog',
  'Social Media Content',
  'Brand / Commercial',
  'Music Video',
  'Event Coverage',
  'Other',
]

const EMPTY = {
  fullName: '',
  email: '',
  company: '',
  address: '',
  types: [],
  otherType: '',
  message: '',
}

export default function HireModal({ open, onClose }) {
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

  const toggleType = (type) => {
    setFields((f) => ({
      ...f,
      types: f.types.includes(type)
        ? f.types.filter((t) => t !== type)
        : [...f.types, type],
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    const selectedTypes = fields.types.map((t) =>
      t === 'Other' && fields.otherType ? `Other: ${fields.otherType}` : t
    ).join(', ')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          botcheck: '',
          name: fields.fullName,
          email: fields.email,
          subject: `New Hire Inquiry — ${selectedTypes || 'General'}`,
          'Company / Business': fields.company || 'N/A',
          'Address': fields.address || 'N/A',
          'Project Type': selectedTypes || 'N/A',
          message: fields.message,
        }),
      })

      const data = await res.json()
      if (data.success) {
        setStatus('success')
      } else {
        console.error('Web3Forms error:', data)
        setStatus(data.message || 'Something went wrong.')
      }
    } catch (err) {
      console.error('Submit error:', err)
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
            className="relative w-full max-w-lg bg-bg-primary border border-black/8 z-10 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

            <div className="p-7 sm:p-10">
              {/* Header */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-gold text-xs tracking-[0.4em] uppercase mb-2 flex items-center gap-3">
                    <span className="w-6 h-px bg-gold" />
                    Work With Me
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl text-text-primary leading-none">
                    LET'S TALK<span className="text-gold">.</span>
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
                  <p className="font-display text-2xl text-text-primary mb-2">MESSAGE SENT</p>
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

                  {/* Full Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-2">Full Name</label>
                      <input
                        type="text"
                        name="fullName"
                        value={fields.fullName}
                        onChange={handleChange}
                        required
                        placeholder="Juan dela Cruz"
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

                  {/* Business/Company Name */}
                  <div>
                    <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-2">
                      Business / Company Name <span className="normal-case tracking-normal text-text-muted/50">(optional)</span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={fields.company}
                      onChange={handleChange}
                      placeholder="Your company or brand"
                      className="w-full bg-bg-card border border-black/8 px-4 py-3 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors duration-200"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-2">
                      Address <span className="normal-case tracking-normal text-text-muted/50">(optional)</span>
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={fields.address}
                      onChange={handleChange}
                      placeholder="City, Province / Country"
                      className="w-full bg-bg-card border border-black/8 px-4 py-3 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors duration-200"
                    />
                  </div>

                  {/* Project Type — multi-select */}
                  <div>
                    <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-3">
                      Project Type <span className="normal-case tracking-normal text-text-muted/50">(select all that apply)</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {PROJECT_TYPES.map((type) => {
                        const checked = fields.types.includes(type)
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => toggleType(type)}
                            className={`text-left px-4 py-3 text-xs tracking-wide border transition-all duration-200 ${
                              checked
                                ? 'border-gold bg-gold/8 text-text-primary'
                                : 'border-black/8 bg-bg-card text-text-muted hover:border-gold/40 hover:text-text-primary'
                            }`}
                          >
                            <span className={`inline-block w-3 h-3 border mr-2 align-middle transition-colors duration-200 ${checked ? 'border-gold bg-gold' : 'border-black/20'}`} />
                            {type}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Other free-text */}
                  <AnimatePresence>
                    {fields.types.includes('Other') && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-2">Tell us what it is</label>
                        <input
                          type="text"
                          name="otherType"
                          value={fields.otherType}
                          onChange={handleChange}
                          placeholder="Describe your project type..."
                          className="w-full bg-bg-card border border-black/8 px-4 py-3 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors duration-200"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Message */}
                  <div>
                    <label className="block text-xs tracking-[0.25em] uppercase text-text-muted mb-2">Message</label>
                    <textarea
                      name="message"
                      value={fields.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Tell me about your project..."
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
                        Send Message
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
