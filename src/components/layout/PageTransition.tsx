/**
 * PageTransition — Wraps each page in Framer Motion AnimatePresence variants.
 * Must be rendered inside an AnimatePresence block in App.tsx.
 */
import { motion } from 'framer-motion'
import { pageVariants } from '../../lib/animations'

export interface PageTransitionProps {
  children: React.ReactNode
}

export default function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}
