import { useSpring, useScroll } from 'framer-motion'

/** Returns a 0→1 spring-smoothed scroll progress value for the whole page */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })
  return smoothProgress
}
