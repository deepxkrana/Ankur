/**
 * Work page — Spotlight + Genre Filter Pills + Animated Card Grid + Lightbox
 */
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import WorkCard from '../components/sections/WorkCard'
import WorkLightbox from '../components/sections/WorkLightbox'
import PlayButton from '../components/ui/PlayButton'
import GenreBadge from '../components/ui/GenreBadge'
import { staggerContainer } from '../lib/animations'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'

type Filter = 'All' | Project['genre']
const filters: Filter[] = ['All', 'Drama', 'Limited', 'Comedy', 'Pilot', 'Documentary']

export default function Work() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [spotlightHovered, setSpotlightHovered] = useState(false)

  const featured = projects.find(p => p.featured)!
  const gridProjects = useMemo(() => {
    const rest = projects.filter(p => !p.featured)
    return activeFilter === 'All' ? rest : rest.filter(p => p.genre === activeFilter)
  }, [activeFilter])

  return (
    <PageTransition>
      <main id="main-content" className="pt-16 min-h-screen">
        {/* Page header */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="text-director-muted text-xs uppercase tracking-widest mb-3">Portfolio</p>
          <h1 className="text-4xl md:text-6xl font-bold text-director-bone">The Work</h1>
        </div>

        {/* Spotlight — Featured project */}
        <section id="spotlight" className="max-w-7xl mx-auto px-6 mb-20" aria-label="Featured project">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-2xl overflow-hidden border border-director-ash">
            {/* Thumbnail — 60% */}
            <div
              className="lg:col-span-3 relative aspect-video lg:aspect-auto cursor-pointer"
              onMouseEnter={() => setSpotlightHovered(true)}
              onMouseLeave={() => setSpotlightHovered(false)}
              onClick={() => setSelectedProject(featured)}
              role="button"
              tabIndex={0}
              aria-label={`Open ${featured.title}`}
              onKeyDown={e => e.key === 'Enter' && setSelectedProject(featured)}
            >
              {/* Featured badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-2 py-0.5 bg-director-accent text-director-black text-[10px] font-bold uppercase tracking-widest rounded">
                  Featured
                </span>
              </div>

              <img
                src={featured.thumbnail}
                alt={`Still from ${featured.title}`}
                className="w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
                width={1280}
                height={720}
              />
              <motion.div
                className="absolute inset-0 bg-black"
                animate={{ opacity: spotlightHovered ? 0.35 : 0.1 }}
              />
              <PlayButton
                size={72}
                visible={spotlightHovered}
                ariaLabel={`Play ${featured.title}`}
              />
            </div>

            {/* Copy panel — 40% */}
            <div className="lg:col-span-2 bg-director-charcoal p-8 flex flex-col justify-center">
              <GenreBadge genre={featured.genre} className="mb-3 self-start" />
              <h2 className="text-2xl md:text-3xl font-bold text-director-bone mb-4">{featured.title}</h2>
              <p className="text-director-muted text-sm leading-relaxed mb-6">{featured.synopsis}</p>
              <div className="flex items-center gap-3 text-director-muted text-xs mb-8">
                <span>{featured.network}</span>
                <span className="w-1 h-1 rounded-full bg-director-muted" aria-hidden="true" />
                <span>{featured.year}</span>
              </div>
              <button
                onClick={() => setSelectedProject(featured)}
                className="inline-flex items-center gap-2 bg-director-bone text-director-black font-semibold text-sm px-5 py-2.5 rounded self-start hover:bg-white transition-colors"
                aria-label={`View details for ${featured.title}`}
              >
                View Project
              </button>
            </div>
          </div>
        </section>

        {/* Filter pills */}
        <section className="max-w-7xl mx-auto px-6 mb-10" aria-label="Filter by genre">
          <div className="flex flex-wrap gap-3" role="group" aria-label="Genre filters">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-widest rounded-full border transition-colors ${
                  activeFilter === f
                    ? 'bg-white text-director-black border-director-blue'
                    : 'bg-transparent text-director-muted border-director-ash hover:border-director-muted hover:text-director-bone'
                }`}
                aria-pressed={activeFilter === f}
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        {/* Grid */}
        <section className="max-w-7xl mx-auto px-6 pb-24" aria-label="Project grid">
          <motion.div
            layout
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {gridProjects.map(project => (
                <WorkCard key={project.id} project={project} onClick={setSelectedProject} />
              ))}
            </AnimatePresence>
          </motion.div>

          {gridProjects.length === 0 && (
            <p className="text-director-muted text-center py-20 text-sm">
              No projects in this category yet.
            </p>
          )}
        </section>
      </main>

      <WorkLightbox project={selectedProject} onClose={() => setSelectedProject(null)} />
    </PageTransition>
  )
}
