/**
 * Footer — Dark 3-column footer with nav, socials, and copyright.
 */
import { Link } from 'react-router-dom'
import { IconBrandInstagram, IconBrandX, IconMail, IconArrowUp } from '@tabler/icons-react'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-director-charcoal border-t border-director-ash" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-director-ash">
          {/* Col 1 — Brand */}
          <div>
            <p className="text-director-bone font-bold text-2xl tracking-tight mb-2">Nadia Osei</p>
            <p className="text-director-muted text-sm leading-relaxed max-w-xs">
              Emmy-nominated television director. Crafting stories that illuminate the full complexity of human experience.
            </p>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <p className="text-director-muted text-xs uppercase tracking-widest mb-4">Navigation</p>
            <ul className="flex flex-col gap-2" role="list">
              {[
                { to: '/',        label: 'Home'    },
                { to: '/work',    label: 'Work'    },
                { to: '/about',   label: 'About'   },
                { to: '/press',   label: 'Press'   },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-director-muted hover:text-director-bone text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact & Socials */}
          <div>
            <p className="text-director-muted text-xs uppercase tracking-widest mb-4">Connect</p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:nadia@creativesagency.com"
                className="flex items-center gap-2 text-director-muted hover:text-director-bone text-sm transition-colors"
                aria-label="Email Nadia Osei"
              >
                <IconMail size={16} />
                nadia@creativesagency.com
              </a>
              <a
                href="https://instagram.com/nadiaosei"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-director-muted hover:text-director-bone text-sm transition-colors"
                aria-label="Nadia Osei on Instagram"
              >
                <IconBrandInstagram size={16} />
                @nadiaosei
              </a>
              <a
                href="https://x.com/nadiaosei"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-director-muted hover:text-director-bone text-sm transition-colors"
                aria-label="Nadia Osei on X"
              >
                <IconBrandX size={16} />
                @nadiaosei
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-director-muted text-xs">
            © {new Date().getFullYear()} Nadia Osei. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-director-muted hover:text-director-bone text-xs uppercase tracking-widest transition-colors"
            aria-label="Back to top"
          >
            Back to Top <IconArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
