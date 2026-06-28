export default function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-black/8 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="font-display text-xl tracking-widest text-text-primary">
          REEL<span className="text-gold">.</span>
        </p>
        <p className="text-text-muted text-xs tracking-widest">
          © {new Date().getFullYear()} · Geomar Cayuban Dalaoyan
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xs tracking-[0.3em] uppercase text-text-muted hover:text-gold transition-colors duration-300 flex items-center gap-2 py-2"
        >
          Back to top
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </footer>
  )
}
