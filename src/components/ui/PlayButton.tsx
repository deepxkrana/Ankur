/**
 * PlayButton — Animated circular play icon overlay for thumbnails.
 */
import { motion } from 'framer-motion'
import { IconPlayerPlay } from '@tabler/icons-react'

export interface PlayButtonProps {
  /** Size in pixels */
  size?: number
  /** Whether the button is visible (controlled by parent hover) */
  visible?: boolean
  onClick?: (e: React.MouseEvent) => void
  ariaLabel?: string
}

export default function PlayButton({
  size = 56,
  visible = true,
  onClick,
  ariaLabel = 'Play video',
}: PlayButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={ariaLabel}
      className="absolute inset-0 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-director-accent"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8 }}
      whileHover={{ scale: 1.12 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <span
        className="flex items-center justify-center rounded-full bg-white/15 backdrop-blur-sm border border-white/30"
        style={{ width: size, height: size }}
      >
        <IconPlayerPlay
          size={size * 0.4}
          fill="white"
          className="text-white ml-0.5"
        />
      </span>
    </motion.button>
  )
}
