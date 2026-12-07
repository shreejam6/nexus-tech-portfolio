import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { lockScroll, unlockScroll } from '../../lib/scroll'

/** Accessible dialog used for case studies, articles and the job application form. */
export default function Modal({ open, onClose, title, label, children, wide = false }) {
  const closeRef = useRef(null)
  const lastFocus = useRef(null)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    document.body.style.overflow = 'hidden'
    lockScroll()
    const t = setTimeout(() => closeRef.current?.focus(), 30)
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
      unlockScroll()
      document.removeEventListener('keydown', onKey)
      lastFocus.current?.focus?.()
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className={`relative max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-white/10 bg-ink-2 shadow-2xl shadow-black/60 sm:rounded-2xl ${wide ? 'sm:max-w-4xl' : 'sm:max-w-2xl'}`}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/8 bg-ink-2/95 px-6 py-4 backdrop-blur">
              <div className="min-w-0">
                {label && <p className="eyebrow text-sky">{label}</p>}
                <h2 className="truncate font-display text-lg font-bold text-white">{title}</h2>
              </div>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
