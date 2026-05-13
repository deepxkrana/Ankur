/**
 * StatCounter — Animated count-up number + label.
 * Triggers when the element scrolls into view.
 */
import { useCountUp } from '../../hooks/useCountUp'

export interface StatCounterProps {
  target: number
  label: string
  suffix?: string
  duration?: number
}

export default function StatCounter({ target, label, suffix = '', duration = 1500 }: StatCounterProps) {
  const { ref, count } = useCountUp(target, duration)

  return (
    <div className="flex flex-col items-center text-center">
      <span
        ref={ref as React.RefObject<HTMLSpanElement>}
        className="text-5xl md:text-6xl font-bold text-director-bone tabular-nums"
        aria-label={`${count}${suffix} ${label}`}
      >
        {count}{suffix}
      </span>
      <span className="text-director-muted text-xs uppercase tracking-widest mt-2">{label}</span>
    </div>
  )
}
