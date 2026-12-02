import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Command, ArrowRight } from 'lucide-react'

const searchData = [
  {
    title: 'Home',
    description: 'Go to the welcome page',
    path: '/',
    keywords: ['home', 'cv', 'resume', 'start', 'welcome', 'portfolio', 'eliyas', 'eliyas siyum biratu', 'software engineer', 'spring boot', 'django'],
  },
  {
    title: 'About',
    description: 'Learn more about me and my background',
    path: '/#about',
    keywords: ['about', 'background', 'education', 'bio', 'profile', 'cv', 'resume', 'eliyas', 'siyum', 'biratu', 'software engineer', 'astu', 'distinction', 'leetcode', 'codeforces', 'afaan oromo', 'amharic'],
  },
  {
    title: 'Skills',
    description: 'Explore my technical skills and expertise',
    path: '/#skills',
    keywords: ['skills', 'technologies', 'spring boot', 'microservices', 'django', 'fastapi', 'laravel', 'python', 'php', 'java', 'postgresql', 'mysql', 'aws', 'yegara', 'react', 'nextjs', 'typescript', 'linux', 'wireshark', 'rag'],
  },
  {
    title: 'Experience',
    description: 'Check out my professional experience',
    path: '/#experience',
    keywords: ['experience', 'work', 'career', 'ola trading', 'super administrator', 'e-school', 'addis-ethioharvard', 'school-of-success', 'internships', 'erp', 'django', 'networking', 'oromia seed enterprise', 'ose', 'insa'],
  },
  {
    title: 'Projects',
    description: 'View my portfolio of projects',
    path: '/#projects',
    keywords: ['projects', 'portfolio', 'erp', 'fleet', 'e-school', 'addis-ethioharvard', 'school-of-success', 'rag', 'ai assistant', 'fastapi', 'smarttasker', 'smart-task-ai', 'skill swap', 'linux', 'wireshark', 'ethio-harvard', 'attendance', 'medical', 'afaan oromo', 'image captioning'],
  },
  {
    title: 'Education',
    description: 'View my educational background',
    path: '/#education',
    keywords: ['education', 'university', 'degree', 'school', 'software engineering', 'astu', 'distinction', 'exit exam', 'cgpa', 'matric', 'oda bisil', 'ejaji', 'jato dirki', '475', '3.75', '97.67', '96.29', '97.5', '93.5', '83'],
  },
  {
    title: 'Achievements',
    description: 'Academic distinction, exit exam, and 500+ LeetCode/CF',
    path: '/#achievements',
    keywords: ['achievements', 'certificate', 'university', 'degree', 'astu', 'software engineering', 'bsc', 'distinction', '2026', 'exit exam', 'leetcode', 'codeforces'],
  },
  {
    title: 'Contact',
    description: 'Get in touch with me',
    path: '/#contact',
    keywords: ['contact', 'email', 'message', 'connect', 'hire', 'collaboration', 'job', 'opportunity', 'whatsapp', 'leetcode', 'addis ababa'],
  },
]

const SearchDialog = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [results, setResults] = useState(searchData)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen((prev) => !prev)
      }

      if (!isOpen) return

      if (e.key === 'Escape') setIsOpen(false)

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % results.length)
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + results.length) % results.length)
      }

      if (e.key === 'Enter' && results.length > 0) {
        e.preventDefault()
        navigate(results[selectedIndex].path)
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, results, selectedIndex, navigate])

  useEffect(() => {
    if (searchQuery) {
      const filtered = searchData.filter((item) => {
        const searchLower = searchQuery.toLowerCase()
        return (
          item.title.toLowerCase().includes(searchLower) ||
          item.description.toLowerCase().includes(searchLower) ||
          item.keywords.some((keyword) => keyword.toLowerCase().includes(searchLower))
        )
      })
      setResults(filtered)
      setSelectedIndex(0)
    } else {
      setResults(searchData)
    }
  }, [searchQuery])

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center space-x-2 px-2.5 py-1.5 theme-text-muted hover:theme-text transition-colors border border-[var(--color-border)] hover:border-[var(--color-border-strong)] rounded-md"
        aria-label="Open search"
      >
        <Search className="w-4 h-4" />
        <span className="text-xs hidden sm:block">Search</span>
        <span className="hidden md:flex items-center space-x-0.5 px-1.5 py-0.5 text-[11px] font-mono-meta border border-[var(--color-border)] rounded">
          <Command className="w-2.5 h-2.5" />
          <span>K</span>
        </span>
      </button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 text-center">
        <div
          className="fixed inset-0 bg-[#0b1524]/60 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
        <div className="inline-block w-full max-w-2xl mt-24 text-left align-middle">
          <div className="relative border border-[var(--color-border-strong)] rounded-lg bg-[var(--color-bg)]">
            <div className="flex items-center px-4 border-b border-[var(--color-border)]">
              <Search className="w-4 h-4 theme-text-muted" />
              <input
                type="text"
                placeholder="Search pages, skills, or projects..."
                className="w-full px-3.5 py-3.5 theme-text bg-transparent border-0 focus:outline-none focus:ring-0 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <div className="flex items-center px-1.5 py-0.5 text-xs font-mono-meta theme-text-subtle border border-[var(--color-border)] rounded">
                <span>Esc</span>
              </div>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {results.length === 0 ? (
                <div className="p-4 text-sm theme-text-muted">No results found.</div>
              ) : (
                <div className="divide-y divide-[var(--color-border)]">
                  {results.map((result, index) => (
                    <button
                      key={result.path}
                      className={`w-full px-4 py-3 text-left hover:bg-[var(--color-accent-soft)] flex items-center justify-between transition-colors ${index === selectedIndex ? 'bg-[var(--color-accent-soft)]' : ''
                        }`}
                      onClick={() => {
                        navigate(result.path)
                        setIsOpen(false)
                      }}
                    >
                      <div>
                        <div className="theme-text font-medium text-sm">{result.title}</div>
                        <div className="text-xs theme-text-muted mt-0.5">{result.description}</div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 theme-accent ${index === selectedIndex ? 'opacity-100' : 'opacity-0'
                          }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchDialog
