/**
 * Navbar — Fixed top nav.
 * Transitions from transparent to frosted-glass on scroll.
 * Uses Framer Motion layoutId for animated active underline.
 */
import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { IconMenu2, IconX } from '@tabler/icons-react'

const navLinks = [
  { to: '/',       label: 'Home'    },
  { to: '/work',   label: 'Work'    },
  { to: '/about',  label: 'About'   },
  { to: '/press',  label: 'Press'   },
]

export interface NavbarProps {
  /** Optional override for logo text */
  directorName?: string
}

export default function Navbar({ directorName = 'Nadia Osei' }: NavbarProps) {
  const { scrollY } = useScroll()
  const bgOpacity  = useTransform(scrollY, [0, 80], [0, 0.85])
  const blurAmount = useTransform(scrollY, [0, 80], [0, 12])
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [location])

  return (
    <motion.header
      style={{ '--blur': blurAmount } as React.CSSProperties}
      className="fixed top-0 left-0 right-0 z-50 h-16"
    >
      {/* Animated bg layer */}
      <motion.div
        style={{ opacity: bgOpacity }}
        className="absolute inset-0 bg-director-black/90 backdrop-blur-md border-b border-director-ash/30"
      />

      <nav className="relative h-full max-w-7xl mx-auto px-6 flex items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <Link to="/" className="flex flex-col leading-none group" aria-label="Nadia Osei — Home">
          <span className="text-director-bone font-bold text-sm tracking-tight group-hover:text-director-accent transition-colors">
            {directorName}
          </span>
          <span className="text-director-muted text-[10px] uppercase tracking-[0.2em] font-light">
            Television Director
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map(({ to, label }) => (
            <li key={to} className="relative">
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors pb-1 ${
                    isActive ? 'text-director-bone' : 'text-director-muted hover:text-director-bone'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-px bg-director-accent"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center px-4 py-1.5 border border-director-bone/40 text-director-bone text-sm font-medium rounded hover:border-director-accent hover:text-director-accent transition-colors"
            aria-label="Contact Nadia Osei"
          >
            Hire Me
          </Link>

          <button
            className="md:hidden text-director-bone p-1"
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="relative md:hidden bg-director-black border-b border-director-ash overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-4 gap-4" role="list">
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `block text-base font-medium transition-colors ${
                        isActive ? 'text-director-accent' : 'text-director-bone'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="block text-base font-medium text-director-accent"
                >
                  Hire Me →
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
