/**
 * AwardCard — Single award with hover lift, icon, and tooltip.
 */
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  IconTrophy, IconStar, IconMedal, IconAward
} from '@tabler/icons-react'
import type { Award } from '../../data/awards'

export interface AwardCardProps {
  award: Award
}

const iconMap = {
  trophy: IconTrophy,
  star:   IconStar,
  medal:  IconMedal,
  award:  IconAward,
}

export default function AwardCard({ award }: AwardCardProps) {
  const [showTooltip, setShowTooltip] = useState(false)
  const Icon = iconMap[award.iconType]

  return (
    <motion.div
      className="relative bg-director-charcoal border border-director-ash rounded-xl p-6 flex flex-col items-center text-center cursor-default"
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onHoverStart={() => setShowTooltip(true)}
      onHoverEnd={() => setShowTooltip(false)}
      onFocus={() => setShowTooltip(true)}
      onBlur={() => setShowTooltip(false)}
      tabIndex={0}
      role="article"
      aria-label={`${award.name}, ${award.ceremony}, ${award.year}`}
    >
      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
          award.won ? 'bg-director-accent/20 text-director-accent' : 'bg-director-ash text-director-muted'
        }`}
      >
        <Icon size={24} />
      </motion.div>

      {/* Badge */}
      {award.won && (
        <span className="text-[9px] font-bold uppercase tracking-widest text-director-accent mb-2">
          Winner
        </span>
      )}

      <h3 className="text-director-bone font-semibold text-sm mb-1">{award.name}</h3>
      <p className="text-director-muted text-xs">{award.ceremony}</p>
      <p className="text-director-muted text-xs">{award.year}</p>

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-2 bg-director-black border border-director-ash rounded-lg text-xs text-director-bone whitespace-nowrap z-10 pointer-events-none shadow-xl"
            role="tooltip"
          >
            {award.category}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
