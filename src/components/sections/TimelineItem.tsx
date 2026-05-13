/**
 * TimelineItem — Single career milestone with animated dot and stem.
 */
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import type { TimelineEntry } from '../../data/timeline'

export interface TimelineItemProps {
  entry: TimelineEntry
  index: number
  isLast: boolean
}

export default function TimelineItem({ entry, index, isLast }: TimelineItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })

  return (
    <div ref={ref} className="relative flex gap-8">
      {/* Left: dot + stem */}
      <div className="flex flex-col items-center">
        {/* Dot */}
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ delay: index * 0.15, duration: 0.4, type: 'spring', stiffness: 260 }}
          className={`w-3 h-3 rounded-full mt-1.5 shrink-0 ${
            entry.isMajor
              ? 'bg-director-accent border-2 border-director-accent'
              : 'bg-transparent border-2 border-director-muted'
          }`}
          aria-hidden="true"
        />
        {/* Stem */}
        {!isLast && (
          <motion.div
            className="w-px bg-director-ash flex-1 mt-2"
            initial={{ height: 0 }}
            animate={isInView ? { height: '100%' } : { height: 0 }}
            transition={{ delay: index * 0.15 + 0.2, duration: 0.8, ease: 'easeInOut' }}
          />
        )}
      </div>

      {/* Right: content */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
        transition={{ delay: index * 0.15 + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`pb-12 ${isLast ? 'pb-0' : ''}`}
      >
        <span className="text-director-blue text-xs font-bold uppercase tracking-widest">{entry.year}</span>
        <h3 className="text-director-bone font-semibold text-base mt-1 mb-0.5">{entry.title}</h3>
        <p className="text-director-muted text-sm mb-2">{entry.subtitle}</p>
        {entry.description && (
          <p className="text-director-muted/70 text-sm leading-relaxed">{entry.description}</p>
        )}
      </motion.div>
    </div>
  )
}
