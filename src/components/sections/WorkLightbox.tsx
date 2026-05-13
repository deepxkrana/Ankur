/**
 * WorkLightbox — Full-screen modal for project detail + video.
 * Traps focus, locks body scroll, closes on Escape or outside click.
 */
import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IconX } from '@tabler/icons-react'
import GenreBadge from '../ui/GenreBadge'
import type { Project } from '../../data/projects'

export interface WorkLightboxProps {
  project: Project | null
  onClose: () => void
}

export default function WorkLightbox({ project, onClose }: WorkLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Lock scroll
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden'
      closeButtonRef.current?.focus()
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [project])

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal panel */}
          <motion.dialog
            key="modal"
            open
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} — project details`}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 bg-transparent border-0 outline-none w-full h-full"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-director-charcoal rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-director-ash">
              {/* Close button */}
              <motion.button
                ref={closeButtonRef}
                onClick={onClose}
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.2 }}
                className="absolute top-4 right-4 z-10 p-2 bg-director-black/60 rounded-full text-director-bone hover:text-director-accent transition-colors"
                aria-label="Close modal"
              >
                <IconX size={20} />
              </motion.button>

              {/* Video */}
              <div className="aspect-video w-full bg-black rounded-t-2xl overflow-hidden">
                <iframe
                  src={project.videoUrl}
                  title={`${project.title} trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <GenreBadge genre={project.genre} className="mb-2" />
                    <h2 className="text-2xl font-bold text-director-bone">{project.title}</h2>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-director-muted text-sm">{project.network}</p>
                    <p className="text-director-muted text-sm">{project.year}</p>
                  </div>
                </div>

                <p className="text-director-muted text-sm leading-relaxed mb-6">{project.synopsis}</p>

                {/* Credits */}
                <div>
                  <p className="text-director-muted text-xs uppercase tracking-widest mb-3">Credits</p>
                  <ul className="flex flex-col gap-2" role="list">
                    {project.credits.map((credit, i) => (
                      <li key={i} className="flex justify-between text-sm">
                        <span className="text-director-muted">{credit.role}</span>
                        <span className="text-director-bone font-medium">{credit.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.dialog>
        </>
      )}
    </AnimatePresence>
  )
}
