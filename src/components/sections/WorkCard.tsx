/**
 * WorkCard — 16:9 project thumbnail card with hover effects.
 * Used on both the Home reel strip and the Work page grid.
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import { scaleIn } from '../../lib/animations'
import GenreBadge from '../ui/GenreBadge'
import PlayButton from '../ui/PlayButton'
import type { Project } from '../../data/projects'

export interface WorkCardProps {
  project: Project
  onClick: (project: Project) => void
}

export default function WorkCard({ project, onClick }: WorkCardProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      variants={scaleIn}
      layout
      className="group cursor-pointer rounded-lg overflow-hidden bg-director-charcoal border border-director-ash"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}
      transition={{ duration: 0.25 }}
      onClick={() => onClick(project)}
      role="button"
      tabIndex={0}
      aria-label={`View ${project.title} — ${project.genre} on ${project.network}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick(project)}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={project.thumbnail}
          alt={`Still from ${project.title}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          width={640}
          height={360}
        />
        {/* Hover overlay */}
        <motion.div
          className="absolute inset-0 bg-black"
          animate={{ opacity: hovered ? 0.4 : 0 }}
          transition={{ duration: 0.2 }}
        />
        {/* Genre badge */}
        <div className="absolute top-3 left-3">
          <GenreBadge genre={project.genre} />
        </div>
        {/* Play button */}
        <PlayButton visible={hovered} ariaLabel={`Play ${project.title}`} />
      </div>

      {/* Info */}
      <div className="p-4">
        <motion.h3
          animate={{ y: hovered ? -2 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-director-bone font-semibold text-sm mb-1"
        >
          {project.title}
        </motion.h3>
        <p className="text-director-muted text-xs">
          {project.network} · {project.year}
        </p>
      </div>
    </motion.article>
  )
}
