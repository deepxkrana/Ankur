/**
 * SkillBar — Animated progress bar that grows on viewport entry.
 */
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export interface SkillBarProps {
  label: string
  percent: number
}

export default function SkillBar({ label, percent }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' })

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-director-bone text-xs font-medium">{label}</span>
        <span className="text-director-muted text-xs">{percent}%</span>
      </div>
      <div className="h-0.5 bg-director-ash rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-director-blue to-director-accent rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percent}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
        />
      </div>
    </div>
  )
}
