/**
 * ReelStrip — 3-card featured work grid on the Home page.
 * Cards stagger in on scroll with useInView.
 */
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { staggerContainer } from '../../lib/animations'
import WorkCard from './WorkCard'
import type { Project } from '../../data/projects'

export interface ReelStripProps {
  projects: Project[]
  onCardClick: (project: Project) => void
}

export default function ReelStrip({ projects, onCardClick }: ReelStripProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -100px 0px' })

  const featured = projects.slice(0, 3)

  return (
    <section ref={ref} className="py-20 px-6 max-w-7xl mx-auto" aria-label="Featured Work">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-12">
        <span className="text-director-muted text-xs uppercase tracking-widest font-semibold">
          Featured Work
        </span>
        <div className="flex-1 h-px bg-director-ash" />
      </div>

      {/* Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {featured.map(project => (
          <WorkCard key={project.id} project={project} onClick={onCardClick} />
        ))}
      </motion.div>

      {/* CTA */}
      <div className="mt-10 text-center">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-director-muted hover:text-director-bone text-sm uppercase tracking-widest transition-colors"
          aria-label="View all work"
        >
          View All Work
          <span className="w-6 h-px bg-current" />
        </Link>
      </div>
    </section>
  )
}
