import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

// Lucide React Icons (inline SVGs for now - install lucide-react package later)
const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
)

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const BookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
)

const HomeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9,22 9,12 15,12 15,22" />
  </svg>
)

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const LogOutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16,17 21,12 16,7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6,9 12,15 18,9" />
  </svg>
)

function DarkModeToggle() {
  const { theme, toggleTheme, isDark } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-300 group"
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className={`transition-transform duration-300 ${isDark ? 'rotate-180' : 'rotate-0'}`}>
        {isDark ? <SunIcon /> : <MoonIcon />}
      </div>
    </button>
  )
}

function NavLink({ to, children, icon: Icon, mobile = false }) {
  const location = useLocation()
  const isActive = location.pathname === to
  
  const baseClasses = mobile
    ? "flex items-center gap-3 px-4 py-3 text-lg font-medium transition-colors duration-200"
    : "relative flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all duration-200 group"
  
  const activeClasses = mobile
    ? isActive ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20" : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700"
    : isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"

  return (
    <Link to={to} className={`${baseClasses} ${activeClasses}`}>
      {Icon && <Icon />}
      <span>{children}</span>
      {!mobile && (
        <div className={`absolute bottom-0 left-0 right-0 h-0.5 gradient-bg transform transition-transform duration-200 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
      )}
    </Link>
  )
}

function UserDropdown({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('[data-dropdown]')) {
        setIsOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [isOpen])

  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase() || 'U'
  }

  return (
    <div className="relative" data-dropdown>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1.5 rounded-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-200 group"
      >
        <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-sm font-semibold">
          {getInitials(user?.name)}
        </div>
        <ChevronDownIcon />
      </button>
      
      {isOpen && (
        <div className="absolute right-0 top-12 w-48 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 shadow-lg py-2 animate-scale-in z-50">
          <div className="px-4 py-2 border-b border-gray-200 dark:border-slate-700">
            <p className="font-medium text-gray-900 dark:text-gray-100">{user?.name}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">{user?.email}</p>
          </div>
          
          <Link
            to="/profile"
            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            <UserIcon />
            Profile
          </Link>
          
          <Link
            to="/my-books"
            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            <BookIcon />
            My Books
          </Link>
          
          <div className="border-t border-gray-200 dark:border-slate-700 mt-2 pt-2">
            <button
              onClick={() => {
                onLogout()
                setIsOpen(false)
              }}
              className="flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200 w-full text-left"
            >
              <LogOutIcon />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function MobileSidebar({ isOpen, onClose, isAuthenticated, user, onLogout }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden animate-fade-in" 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-80 max-w-[90vw] xs:max-w-[85vw] bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border-l border-gray-200 dark:border-slate-700 z-50 md:hidden transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-3 xs:p-4 border-b border-gray-200 dark:border-slate-700">
            <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent text-lg xs:text-xl font-bold font-poppins">BookHub</span>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-200"
            >
              <XIcon />
            </button>
          </div>
          
          {/* Navigation */}
          <div className="flex-1 py-3 xs:py-4">
            <nav className="space-y-1 px-2">
              {isAuthenticated && (
                <>
                  <NavLink to="/" icon={HomeIcon} mobile onClick={onClose}>
                    Home
                  </NavLink>
                  <NavLink to="/books" icon={BookIcon} mobile onClick={onClose}>
                    Books
                  </NavLink>
                  <NavLink to="/add-book" icon={PlusIcon} mobile onClick={onClose}>
                    Add Book
                  </NavLink>
                </>
              )}
            </nav>
          </div>
          
          {/* Footer */}
          <div className="p-3 xs:p-4 border-t border-gray-200 dark:border-slate-700 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Theme</span>
              <DarkModeToggle />
            </div>
            
              {isAuthenticated ? (
              <div className="space-y-2">
                <div className="p-2 xs:p-3 bg-gray-100 dark:bg-slate-700 rounded-lg">
                  <div className="flex items-center gap-2 xs:gap-3">
                    <div className="w-8 h-8 xs:w-10 xs:h-10 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm xs:text-base">
                      {user?.name?.split(' ').map(word => word[0]).join('').toUpperCase() || 'U'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-gray-900 dark:text-gray-100 text-sm xs:text-base truncate">{user?.name}</p>
                      <p className="text-xs xs:text-sm text-gray-600 dark:text-gray-300 truncate">{user?.email}</p>
                    </div>
                  </div>
                </div>
                <Link
                  to="/profile"
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors duration-200"
                >
                  <UserIcon />
                  Profile
                </Link>
                
                <Link
                  to="/my-books"
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors duration-200"
                >
                  <BookIcon />
                  My Books
                </Link>
                
                <button
                  onClick={() => {
                    onLogout()
                    onClose()
                  }}
                  className="flex items-center gap-3 px-4 py-3 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200 w-full text-left"
                >
                  <LogOutIcon />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  to="/login"
                  onClick={onClose}
                  className="block w-full text-center px-6 py-4 text-primary border border-color rounded-xl hover:bg-surface-hover transition-colors duration-200 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={onClose}
                  className="block w-full text-center px-6 py-4 btn-primary rounded-xl font-medium"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      setScrolled(isScrolled)
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Close mobile menu on route change
  const location = useLocation()
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  return (
    <>
<nav className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-slate-700/50' 
          : 'bg-white/60 dark:bg-slate-900/60 backdrop-blur-lg border-b border-gray-200/30 dark:border-slate-700/30'
      }`}>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 xs:h-16 md:h-[70px]">
            {/* Logo */}
            <Link 
              to="/" 
              className="gradient-text text-lg xs:text-xl md:text-2xl font-bold font-poppins hover:scale-105 transition-transform duration-200 truncate"
            >
              BookHub
            </Link>
            
            {/* Desktop Navigation */}
            {isAuthenticated && (
              <div className="hidden md:flex items-center justify-center flex-1 mx-4 lg:mx-8">
                <nav className="flex items-center gap-1 lg:gap-2">
                  <NavLink to="/" icon={HomeIcon}>
                    Home
                  </NavLink>
                  <NavLink to="/books" icon={BookIcon}>
                    Books
                  </NavLink>
                  <NavLink to="/add-book" icon={PlusIcon}>
                    Add Book
                  </NavLink>
                </nav>
              </div>
            )}
            
            {/* Desktop Right Side */}
            <div className="hidden md:flex items-center gap-2 lg:gap-3">
              <DarkModeToggle />
              
              {isAuthenticated ? (
                <UserDropdown user={user} onLogout={logout} />
              ) : (
                <div className="flex items-center gap-2 lg:gap-3">
                  <Link
                    to="/login"
                    className="px-4 lg:px-6 py-2.5 lg:py-3 text-xs lg:text-sm font-medium text-primary border border-color rounded-xl hover:bg-surface-hover transition-all duration-200 hover-lift whitespace-nowrap text-center inline-flex items-center justify-center min-w-[80px]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="btn-primary px-4 lg:px-6 py-2.5 lg:py-3 text-xs lg:text-sm font-medium rounded-xl whitespace-nowrap text-center inline-flex items-center justify-center min-w-[80px]"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1.5 xs:p-2 rounded-lg text-secondary hover:text-primary hover:bg-surface-hover transition-all duration-200 ml-2"
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        isAuthenticated={isAuthenticated}
        user={user}
        onLogout={logout}
      />
      
    </>
  )
}


