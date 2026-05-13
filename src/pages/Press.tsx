import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import PressQuote from '../components/sections/PressQuote'
import AwardCard from '../components/sections/AwardCard'
import { staggerContainer, fadeUp } from '../lib/animations'
import { pressQuotes, pressInterviews } from '../data/pressQuotes'
import { awards } from '../data/awards'

export default function Press() {
  return (
    <PageTransition>
      <main id="main-content" className="pt-16 min-h-screen">
        <section className="max-w-7xl mx-auto px-6 py-16">
          <p className="text-director-muted text-xs uppercase tracking-widest mb-3">Recognition</p>
          <h1 className="text-4xl md:text-6xl font-bold text-director-bone mb-4">Press & Awards</h1>
          <p className="text-director-muted max-w-2xl text-sm md:text-base">
            Selected press highlights and career accolades across drama, documentary, and limited series work.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20" aria-label="Press quotes">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-director-muted text-xs uppercase tracking-widest font-semibold">Critics</span>
            <div className="flex-1 h-px bg-director-ash" />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {pressQuotes.map((quote) => (
              <PressQuote key={quote.id} quote={quote} />
            ))}
          </motion.div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20" aria-label="Interviews">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-director-muted text-xs uppercase tracking-widest font-semibold">Interviews</span>
            <div className="flex-1 h-px bg-director-ash" />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {pressInterviews.map((item) => (
              <motion.a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                className="block rounded-xl border border-director-ash bg-director-charcoal p-5 hover:border-director-muted transition-colors"
                aria-label={`Read interview: ${item.title}`}
              >
                <p className="text-director-bone font-medium text-sm md:text-base mb-2">{item.title}</p>
                <p className="text-director-muted text-xs uppercase tracking-wider">
                  {item.publication} · {item.date}
                </p>
              </motion.a>
            ))}
          </motion.div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-24" aria-label="Awards">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-director-muted text-xs uppercase tracking-widest font-semibold">Awards</span>
            <div className="flex-1 h-px bg-director-ash" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {awards.map((award) => (
              <AwardCard key={award.id} award={award} />
            ))}
          </div>
        </section>
      </main>
    </PageTransition>
  )
}
