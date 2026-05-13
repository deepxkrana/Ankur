/**
 * Hero — Full-viewport hero section with staggered animation,
 * gradient scrim, Emmy badge, and scroll indicator.
 */
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { IconPlayerPlay } from '@tabler/icons-react'
import { staggerContainer, fadeUp } from '../../lib/animations'
import ScrollIndicator from '../ui/ScrollIndicator'

export interface HeroProps {
  backgroundImage?: string
}

export default function Hero({ backgroundImage = '/images/hero_bg.png' }: HeroProps) {
  return (
    <section
      className="relative h-screen min-h-[600px] flex flex-col justify-end overflow-hidden"
      aria-label="Hero section"
      id="main-content"
    >
      {/* Background image */}
      <img
        src={backgroundImage}
        alt="Nadia Osei on a television production set"
        className="absolute inset-0 w-full h-full object-cover"
        fetchPriority="high"
        loading="eager"
        width={1920}
        height={1080}
      />

      {/* Gradient scrim */}
      <div className="absolute inset-0 bg-hero-scrim" />

      {/* Extra top scrim for nav readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

      {/* Content — anchored bottom-left */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-20 md:pb-28">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Emmy badge */}
          <motion.div variants={fadeUp} className="mb-5">
            <span className="inline-flex items-center gap-2 bg-director-accent/20 border border-director-accent/40 text-director-accent text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-director-accent animate-pulse" />
              Emmy-Nominated Director · 2024
            </span>
          </motion.div>

          {/* Director name */}
          <motion.h1 variants={fadeUp} className="font-bold text-white leading-none mb-4">
            <span className="block text-5xl md:text-7xl lg:text-8xl">Nadia</span>
            <span className="block text-5xl md:text-7xl lg:text-8xl">Osei</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p variants={fadeUp} className="text-director-bone/70 text-lg md:text-xl font-light mb-8 max-w-xl">
            Television director of drama, limited series &amp; documentary.
            Stories that refuse to look away.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 bg-white text-director-black font-semibold text-sm px-6 py-3 rounded hover:bg-director-bone transition-colors"
              aria-label="View Nadia Osei's showreel"
            >
              View Showreel
            </Link>
            <Link
              to="/work#spotlight"
              className="inline-flex items-center gap-2 border border-white/50 text-white font-medium text-sm px-6 py-3 rounded hover:border-white hover:bg-white/10 transition-colors backdrop-blur-sm"
              aria-label="See latest project"
            >
              <IconPlayerPlay size={16} className="opacity-70" />
              Latest Project
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  )
}
