/**
 * GenreBadge — Semantic color badge for each project genre.
 */
import type { Project } from '../../data/projects'

export interface GenreBadgeProps {
  genre: Project['genre']
  className?: string
}

const genreStyles: Record<Project['genre'], string> = {
  Drama:        'bg-blue-900/60 text-blue-300 border-blue-700/40',
  Comedy:       'bg-teal-900/60 text-teal-300 border-teal-700/40',
  Limited:      'bg-amber-900/60 text-amber-300 border-amber-700/40',
  Pilot:        'bg-rose-900/60 text-rose-300 border-rose-700/40',
  Documentary:  'bg-purple-900/60 text-purple-300 border-purple-700/40',
}

export default function GenreBadge({ genre, className = '' }: GenreBadgeProps) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest rounded border ${genreStyles[genre]} ${className}`}
      aria-label={`Genre: ${genre}`}
    >
      {genre}
    </span>
  )
}
