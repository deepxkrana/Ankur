/**
 * About page — Mini hero + Director's Statement + Career Timeline + Skills + CV CTA
 */
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import TimelineItem from '../components/sections/TimelineItem'
import SkillBar from '../components/sections/SkillBar'
import { staggerContainer, fadeUp } from '../lib/animations'
import { timeline } from '../data/timeline'
import { IconDownload, IconCamera, IconUsers, IconMusic } from '@tabler/icons-react'

const skillCategories = [
  {
    icon: IconCamera,
    title: 'Visual Storytelling',
    skills: [
      { label: 'Shot Composition', percent: 90 },
      { label: 'Color Theory',     percent: 85 },
    ],
  },
  {
    icon: IconUsers,
    title: 'Cast Direction',
    skills: [
      { label: 'Performance Coaching', percent: 88 },
      { label: 'Tone Calibration',     percent: 80 },
    ],
  },
  {
    icon: IconMusic,
    title: 'Post-Production',
    skills: [
      { label: 'Editorial Oversight', percent: 92 },
      { label: 'Sound Design',        percent: 78 },
    ],
  },
]

const statementLines = [
  "I believe television is the last truly democratic art form — a medium capable of reaching",
  "millions with stories that feel personal, urgent, and true. My practice begins with",
  "listening: to actors, to locations, to silence. Every frame I compose is a question",
  "I'm asking the audience to sit with. Not to answer, but to feel the weight of.",
  "That discomfort, that recognition — that is where the work lives.",
]

export default function About() {
  const statementRef = useRef<HTMLDivElement>(null)
  const statementInView = useInView(statementRef, { once: true, margin: '0px 0px -60px 0px' })

  return (
    <PageTransition>
      <main id="main-content" className="pt-16">
        {/* Mini hero — 50vh */}
        <section
          className="relative flex flex-col justify-end overflow-hidden"
          style={{ height: '50vh', minHeight: 340 }}
          aria-label="About hero"
        >
          <img
            src="/images/hero_bg.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-director-black via-director-black/60 to-black/30" />
          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-16">
            <p className="text-director-muted text-xs uppercase tracking-widest mb-2">Portfolio</p>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">The Director</h1>
            <p className="text-director-bone/70 text-lg mt-3">A decade of stories told without apology.</p>
          </div>
        </section>

        {/* Director's Statement */}
        <section className="py-24 px-6 max-w-4xl mx-auto" aria-label="Director's statement">
          <div className="flex items-center gap-4 mb-12">
            <span className="font-serif text-9xl text-director-accent/25 leading-none select-none" aria-hidden="true">
              &ldquo;
            </span>
          </div>

          <motion.div
            ref={statementRef}
            variants={staggerContainer}
            initial="hidden"
            animate={statementInView ? 'visible' : 'hidden'}
          >
            {statementLines.map((line, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className={`font-serif text-director-bone/90 leading-relaxed ${
                  i === 0 ? 'text-xl md:text-2xl' : 'text-lg md:text-xl'
                }`}
              >
                {line}
              </motion.p>
            ))}
          </motion.div>

          {/* Pull quote */}
          <blockquote className="mt-12 pl-6 border-l-2 border-director-accent font-serif italic text-director-accent text-xl md:text-2xl">
            "Every frame is a question. Not to answer — but to feel."
          </blockquote>
        </section>

        {/* Career Timeline */}
        <section className="py-16 px-6 max-w-3xl mx-auto" aria-label="Career timeline">
          <div className="flex items-center gap-4 mb-12">
            <span className="text-director-muted text-xs uppercase tracking-widest font-semibold">Career</span>
            <div className="flex-1 h-px bg-director-ash" />
          </div>
          <div>
            {timeline.map((entry, i) => (
              <TimelineItem
                key={entry.id}
                entry={entry}
                index={i}
                isLast={i === timeline.length - 1}
              />
            ))}
          </div>
        </section>

        {/* Craft & Expertise */}
        <section className="py-16 px-6 max-w-7xl mx-auto" aria-label="Craft and expertise">
          <div className="flex items-center gap-4 mb-12">
            <span className="text-director-muted text-xs uppercase tracking-widest font-semibold">Craft &amp; Expertise</span>
            <div className="flex-1 h-px bg-director-ash" />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {skillCategories.map(cat => (
              <motion.div
                key={cat.title}
                variants={fadeUp}
                className="bg-director-charcoal border border-director-ash rounded-xl p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-director-ash flex items-center justify-center mb-4">
                  <cat.icon size={20} className="text-director-accent" />
                </div>
                <h3 className="text-director-bone font-semibold text-sm mb-5">{cat.title}</h3>
                {cat.skills.map(skill => (
                  <SkillBar key={skill.label} label={skill.label} percent={skill.percent} />
                ))}
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* CV Download CTA */}
        <section className="py-16 px-6 max-w-7xl mx-auto mb-8" aria-label="Download CV">
          <div className="bg-gradient-to-r from-director-charcoal to-director-ash border border-director-ash rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-director-bone font-bold text-xl mb-1">Download Full CV</h2>
              <p className="text-director-muted text-sm">Complete credits, awards, and press mentions.</p>
            </div>
            <a
              href="#"
              download
              className="inline-flex items-center gap-2 bg-director-bone text-director-black font-semibold text-sm px-6 py-3 rounded hover:bg-white transition-colors shrink-0"
              aria-label="Download Nadia Osei CV (PDF)"
            >
              <IconDownload size={16} />
              Download CV (PDF)
            </a>
          </div>
        </section>
      </main>
    </PageTransition>
  )
}
