import { createContext, useContext, useMemo, useState } from 'react'

const NavigationContext = createContext(null)

export const NAV_ITEMS = [
  { path: '/', sectionId: 'home', label: 'Home' },
  { path: '/#about', sectionId: 'about', label: 'About' },
  { path: '/#skills', sectionId: 'skills', label: 'Skills' },
  { path: '/#experience', sectionId: 'experience', label: 'Experience' },
  { path: '/#projects', sectionId: 'projects', label: 'Projects' },
  { path: '/#education', sectionId: 'education', label: 'Education' },
  { path: '/#achievements', sectionId: 'achievements', label: 'Achievements' },
  { path: '/#contact', sectionId: 'contact', label: 'Contact' },
]

export function NavigationProvider({ children }) {
  const [activePath, setActivePath] = useState('/')

  const value = useMemo(
    () => ({ activePath, setActivePath }),
    [activePath],
  )

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)

  if (!context) {
    throw new Error('useNavigation must be used inside NavigationProvider')
  }

  return context
}
