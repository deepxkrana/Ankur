/**
 * BioTeaser — 2-col split: parallax portrait (left) + bio copy + stat badges (right).
 */
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { fadeUp, staggerContainer } from '../../lib/animations'

export default function BioTeaser() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-30, 30])

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 max-w-7xl mx-auto"
      aria-label="About Nadia Osei"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Portrait with parallax */}
        <div className="relative overflow-hidden rounded-2xl aspect-[4/5] max-w-md mx-auto lg:mx-0">
          <motion.img
            style={{ y }}
            src="/images/director_portrait.png"
            alt="Nadia Osei, TV director, on set"
            className="w-full h-[115%] object-cover object-top"
            loading="lazy"
            width={600}
            height={750}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-director-black/60 via-transparent to-transparent rounded-2xl" />
        </div>

        {/* Copy */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-director-blue" />
            <span className="text-director-blue text-xs uppercase tracking-widest font-semibold">
              The Director
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-director-bone mb-6 leading-tight">
            Nadia Osei
          </motion.h2>

          <motion.p variants={fadeUp} className="text-director-muted text-base leading-relaxed mb-4">
            Nadia Osei is an Emmy-nominated television director whose work spans drama, documentary,
            and limited series. Over a decade-long career, she has collaborated with HBO, ABC, Netflix,
            Apple TV+, and FX to craft stories defined by emotional precision and visual authority.
          </motion.p>
          <motion.p variants={fadeUp} className="text-director-muted text-base leading-relaxed mb-8">
            Her commitment to authentic storytelling — grounded in meticulous character research and
            a painterly approach to light — has earned her a DGA Award, a Peabody, and a dedicated
            audience of critics and viewers alike.
          </motion.p>

          {/* Award pills */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-8">
            {['Emmy Nominated 2024', 'DGA Award Winner', 'Peabody Award'].map(award => (
              <motion.span
                key={award}
                whileHover={{ scale: 1.05 }}
                className="px-3 py-1 text-xs font-semibold bg-director-ash text-director-bone border border-director-ash rounded-full"
              >
                {award}
              </motion.span>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-director-bone text-sm font-medium hover:text-director-accent transition-colors"
              aria-label="Read more about Nadia Osei"
            >
              Full Biography
              <span className="w-6 h-px bg-current" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
