import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import SearchDialog from './SearchDialog'
import ThemeToggle from './ThemeToggle'
import ProfileAvatar from './ProfileAvatar'
import { NAV_ITEMS, useNavigation } from '../context/NavigationContext'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { activePath, setActivePath } = useNavigation()

  const isActive = (item) => {
    if (location.pathname === '/') {
      return activePath === item.path || (item.sectionId === 'home' && activePath === '/')
    }
    if (item.sectionId === 'achievements' && location.pathname === '/certificates') {
      return true
    }
    return location.pathname === `/${item.sectionId}` || (item.sectionId === 'home' && location.pathname === '/')
  }

  const handleNavClick = (e, item) => {
    e.preventDefault()
    setIsMenuOpen(false)
    setActivePath(item.path)

    if (location.pathname === '/') {
      if (item.sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        window.history.replaceState(null, '', '/')
      } else {
        const el = document.getElementById(item.sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          window.history.replaceState(null, '', item.path)
        }
      }
    } else {
      navigate(item.path)
    }
  }

  return (
    <header className="fixed top-0 w-full z-50 theme-nav border-b border-[var(--color-border)] safe-area-top">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
            className="flex items-center gap-2.5 sm:gap-3 group"
          >
            <ProfileAvatar size="nav" priority />
            <span className="font-editorial text-lg sm:text-xl font-semibold theme-text group-hover:opacity-85 transition-opacity hidden sm:inline">
              Eliyas Siyum
            </span>
            <span className="font-editorial text-lg font-semibold theme-text group-hover:opacity-85 transition-opacity sm:hidden">
              Eliyas
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:flex items-center space-x-1">
            {NAV_ITEMS.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNavClick(e, link)}
                className={`nav-link ${isActive(link) ? 'nav-link-active' : ''}`}
                aria-current={isActive(link) ? 'page' : undefined}
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center space-x-1.5 pl-3 ml-2 border-l border-[var(--color-border)]">
              <SearchDialog />
              <ThemeToggle />
            </div>
          </nav>

          <div className="flex lg:hidden items-center space-x-1.5">
            <ThemeToggle />
            <SearchDialog />
            <button
              className="p-2 rounded-md theme-text-muted hover:theme-text transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          className="lg:hidden border-t border-[var(--color-border)] theme-nav"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNavClick(e, link)}
                className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive(link)
                    ? 'font-semibold theme-primary bg-[var(--color-accent-soft)]'
                    : 'theme-text-muted hover:theme-text'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  )
}

export default Navbar
