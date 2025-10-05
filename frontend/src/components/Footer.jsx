import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

// Lucide React Icons (inline SVGs)
const BookIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
)



const HeartIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

const TwitterIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
)

const FacebookIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const InstagramIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const LinkedInIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const GithubIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const MailIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const PhoneIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const MapPinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const ChevronUpIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="18,15 12,9 6,15" />
  </svg>
)

// Newsletter subscription component
function NewsletterSubscription() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email.trim() || loading) return

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true)
      setLoading(false)
      setEmail('')
    }, 1000)
  }

  return (
    <div className="space-y-3 xs:space-y-4">
      <h3 className="text-base xs:text-lg font-semibold text-primary mb-2 xs:mb-3">
        Stay Updated
      </h3>
      <p className="text-secondary text-xs xs:text-sm leading-relaxed mb-3 xs:mb-4">
        Get the latest book recommendations, reviews, and community updates delivered to your inbox.
      </p>
      
      {isSubscribed ? (
        <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20,6 9,17 4,12" />
            </svg>
          </div>
          <span className="text-green-700 dark:text-green-300 text-sm font-medium">
            Successfully subscribed!
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubscribe} className="space-y-2 xs:space-y-3">
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-4 xs:px-5 py-3 xs:py-3.5 pr-12 xs:pr-14 bg-surface border border-color rounded-xl xs:rounded-2xl text-primary placeholder-secondary/70 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 text-sm xs:text-base"
              required
            />
            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="absolute right-2 xs:right-2.5 top-1/2 -translate-y-1/2 p-2 xs:p-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg xs:rounded-xl hover:from-primary-600 hover:to-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-95 inline-flex items-center justify-center"
            >
              {loading ? (
                <div className="w-3 h-3 xs:w-4 xs:h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="xs:hidden">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22,2 15,22 11,13 2,9 22,2" />
                  </svg>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden xs:block">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22,2 15,22 11,13 2,9 22,2" />
                  </svg>
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </form>
      )}
    </div>
  )
}

// Social media links component
function SocialLinks() {
  const socialLinks = [
    { icon: TwitterIcon, href: 'https://twitter.com/bookhub', label: 'Twitter', color: 'hover:text-blue-400' },
    { icon: FacebookIcon, href: 'https://facebook.com/bookhub', label: 'Facebook', color: 'hover:text-blue-600' },
    { icon: InstagramIcon, href: 'https://instagram.com/bookhub', label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: LinkedInIcon, href: 'https://linkedin.com/company/bookhub', label: 'LinkedIn', color: 'hover:text-blue-700' },
    { icon: GithubIcon, href: 'https://github.com/bookhub', label: 'GitHub', color: 'hover:text-gray-900 dark:hover:text-white' },
  ]

  return (
    <div className="flex items-center gap-2 xs:gap-3 md:gap-4">
      {socialLinks.map(({ icon: Icon, href, label, color }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`p-1.5 xs:p-2 bg-surface-hover rounded-lg xs:rounded-xl text-secondary transition-all duration-200 hover:scale-110 hover:-translate-y-1 ${color}`}
          aria-label={label}
        >
          <>
            <Icon size={16} className="xs:hidden" />
            <Icon size={18} className="hidden xs:block md:hidden" />
            <Icon size={20} className="hidden md:block" />
          </>
        </a>
      ))}
    </div>
  )
}

// Back to top button component
function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-50 p-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full shadow-lg hover:shadow-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 hover:scale-110 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label="Back to top"
    >
      <ChevronUpIcon size={20} />
    </button>
  )
}

// Main Footer component
export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Browse Books', href: '/books' },
    { label: 'Add a Book', href: '/add-book' },
    { label: 'Reviews', href: '/reviews' },
  ]

  const supportLinks = [
    { label: 'Help Center', href: '/help' },
    { label: 'Contact Support', href: '/contact' },
    { label: 'Community Guidelines', href: '/guidelines' },
    { label: 'Report Issue', href: '/report' },
  ]

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'DMCA', href: '/dmca' },
  ]

  return (
    <>
      <footer className="bg-surface dark:bg-slate-900 text-primary border-t border-color relative">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 xs:px-6">
          {/* Top Section */}
          <div className="py-12 xs:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xs:gap-8 lg:gap-12">
              {/* Brand Section - Takes up more space */}
              <div className="lg:col-span-4 space-y-4 xs:space-y-6">
                <div>
                  <Link 
                    to="/" 
                    className="inline-flex items-center gap-2 xs:gap-3 group"
                  >
                    <div className="p-1.5 xs:p-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg xs:rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <BookIcon size={20} className="text-white xs:hidden" />
                      <BookIcon size={24} className="text-white hidden xs:block" />
                    </div>
                    <span className="text-xl xs:text-2xl font-bold gradient-text font-poppins">
                      BookHub
                    </span>
                  </Link>
                </div>
                
                <p className="text-secondary leading-relaxed max-w-md text-sm xs:text-base">
                  Discover, review, and share your favorite books with a passionate community of readers. Join thousands of book lovers on their literary journey.
                </p>

                <div className="space-y-3 xs:space-y-4">
                  <h4 className="text-xs xs:text-sm font-semibold text-primary uppercase tracking-wide">
                    Connect With Us
                  </h4>
                  <SocialLinks />
                </div>

                {/* Contact Info */}
                <div className="space-y-2 xs:space-y-3 pt-2">
                  <div className="flex items-center gap-2 xs:gap-3 text-secondary">
                    <MailIcon size={14} className="flex-shrink-0 xs:hidden" />
                    <MailIcon size={16} className="flex-shrink-0 hidden xs:block" />
                    <a href="mailto:hello@bookhub.com" className="hover:text-primary transition-colors duration-200 text-sm xs:text-base truncate">
                      hello@bookhub.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 xs:gap-3 text-secondary">
                    <PhoneIcon size={14} className="flex-shrink-0 xs:hidden" />
                    <PhoneIcon size={16} className="flex-shrink-0 hidden xs:block" />
                    <a href="tel:+1234567890" className="hover:text-primary transition-colors duration-200 text-sm xs:text-base">
                      +1 (234) 567-890
                    </a>
                  </div>
                  <div className="flex items-center gap-2 xs:gap-3 text-secondary">
                    <MapPinIcon size={14} className="flex-shrink-0 xs:hidden" />
                    <MapPinIcon size={16} className="flex-shrink-0 hidden xs:block" />
                    <span className="text-sm xs:text-base">San Francisco, CA</span>
                  </div>
                </div>
              </div>

              {/* Links Sections */}
              <div className="lg:col-span-6 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-6 xs:gap-8">
                {/* Quick Links */}
                <div className="space-y-3 xs:space-y-4">
                  <h3 className="text-base xs:text-lg font-semibold text-primary">
                    Quick Links
                  </h3>
                  <ul className="space-y-2 xs:space-y-3">
                    {quickLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.href}
                          className="text-secondary hover:text-primary transition-colors duration-200 hover:translate-x-1 inline-block text-sm xs:text-base"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Support */}
                <div className="space-y-3 xs:space-y-4">
                  <h3 className="text-base xs:text-lg font-semibold text-primary">
                    Support
                  </h3>
                  <ul className="space-y-2 xs:space-y-3">
                    {supportLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.href}
                          className="text-secondary hover:text-primary transition-colors duration-200 hover:translate-x-1 inline-block text-sm xs:text-base"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Legal */}
                <div className="space-y-3 xs:space-y-4 xs:col-span-2 sm:col-span-1">
                  <h3 className="text-base xs:text-lg font-semibold text-primary">
                    Legal
                  </h3>
                  <ul className="space-y-2 xs:space-y-3">
                    {legalLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.href}
                          className="text-secondary hover:text-primary transition-colors duration-200 hover:translate-x-1 inline-block text-sm xs:text-base"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Newsletter Section */}
              <div className="lg:col-span-2">
                <NewsletterSubscription />
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-color/50 py-6 xs:py-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-3 xs:gap-4">
              <div className="flex flex-col xs:flex-row items-center gap-2 xs:gap-4 text-xs xs:text-sm text-secondary text-center xs:text-left">
                <div className="flex items-center gap-1">
                  <span>© {currentYear} BookHub. All rights reserved.</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>Made with</span>
                  <HeartIcon className="text-red-500 animate-pulse" />
                  <span>for book lovers everywhere</span>
                </div>
              </div>

              <div className="flex flex-col xs:flex-row items-center gap-3 xs:gap-6 text-xs xs:text-sm">
                <span className="text-secondary">
                  Version 2.1.0
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-secondary">All systems operational</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-gradient-to-r from-primary-500/5 to-primary-600/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-gradient-to-r from-secondary/5 to-primary-500/5 rounded-full blur-2xl"></div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <BackToTop />
    </>
  )
}
