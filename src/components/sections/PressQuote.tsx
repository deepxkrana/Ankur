/**
 * PressQuote — Decorative critic quote card with publication source and arrow link.
 */
import { motion } from 'framer-motion'
import { IconArrowUpRight } from '@tabler/icons-react'
import { scaleIn } from '../../lib/animations'
import type { PressQuote as PressQuoteType } from '../../data/pressQuotes'

export interface PressQuoteProps {
  quote: PressQuoteType
}

export default function PressQuote({ quote }: PressQuoteProps) {
  return (
    <motion.article
      variants={scaleIn}
      className="bg-director-charcoal border border-director-ash rounded-xl p-6 md:p-8 flex flex-col"
    >
      {/* Decorative quote mark */}
      <span className="font-serif text-6xl text-director-accent/30 leading-none mb-2 select-none" aria-hidden="true">
        &ldquo;
      </span>

      {/* Quote text */}
      <blockquote className="font-serif italic text-director-bone/90 text-base md:text-lg leading-relaxed flex-1 mb-6">
        {quote.quote}
      </blockquote>

      {/* Source */}
      <div className="flex items-center justify-between gap-4 mt-auto">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-director-ash flex items-center justify-center text-director-muted text-xs font-bold shrink-0">
            {quote.initials}
          </div>
          <div>
            <p className="text-director-bone text-sm font-medium">{quote.author}</p>
            <p className="text-director-muted text-xs">{quote.publication}</p>
          </div>
        </div>
        <a
          href={quote.articleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-director-muted hover:text-director-bone transition-colors"
          aria-label={`Read full article from ${quote.publication}`}
        >
          <IconArrowUpRight size={18} />
        </a>
      </div>
    </motion.article>
  )
}
