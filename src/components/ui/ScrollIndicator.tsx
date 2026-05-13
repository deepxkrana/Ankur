/**
 * ScrollIndicator — Vertical "Scroll" text + line that pulses in a loop.
 * Positioned at the bottom-right of the hero section.
 */
import { motion } from 'framer-motion'

export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 right-8 flex flex-col items-center gap-3" aria-hidden="true">
      {/* Pulsing line */}
      <motion.div
        className="w-px bg-director-bone/40"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 48, opacity: [0, 1, 0.4, 1] }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }}
      />
      {/* Rotated text */}
      <span
        className="text-director-muted text-[10px] uppercase tracking-[0.3em] font-light"
        style={{ writingMode: 'vertical-lr', transform: 'rotate(180deg)' }}
      >
        Scroll
      </span>
    </div>
  )
}
