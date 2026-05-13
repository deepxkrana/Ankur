/**
 * Home page — Hero + Featured Work Strip + Bio Teaser + Stats Row
 */
import { useState } from 'react'
import PageTransition from '../components/layout/PageTransition'
import Hero from '../components/sections/Hero'
import ReelStrip from '../components/sections/ReelStrip'
import BioTeaser from '../components/sections/BioTeaser'
import WorkLightbox from '../components/sections/WorkLightbox'
import StatCounter from '../components/ui/StatCounter'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'

const stats = [
  { target: 20, label: 'Episodes Directed', suffix: '+' },
  { target: 4,  label: 'Emmy Nominations',  suffix: ''  },
  { target: 12, label: 'Network Pilots',     suffix: ''  },
  { target: 3,  label: 'Peabody Awards',     suffix: ''  },
]

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const handleCardClick = (project: Project) => {
    setSelectedProject(project)
  }

  return (
    <PageTransition>
      <main id="main-content">
        <Hero />

        <ReelStrip projects={projects} onCardClick={handleCardClick} />

        {/* Stats row */}
        <section className="py-16 border-y border-director-ash" aria-label="Career statistics">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={stat.label} className="relative">
                  {i > 0 && (
                    <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-director-ash" aria-hidden="true" />
                  )}
                  <StatCounter target={stat.target} label={stat.label} suffix={stat.suffix} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <BioTeaser />
      </main>

      <WorkLightbox project={selectedProject} onClose={() => setSelectedProject(null)} />
    </PageTransition>
  )
}
