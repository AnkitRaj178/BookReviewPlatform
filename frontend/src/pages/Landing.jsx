import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Lucide React Icons (inline SVGs)
const BookIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
)

const StarIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
)

const UsersIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const TrendingUpIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23,6 13.5,15.5 8.5,10.5 1,18" />
    <polyline points="17,6 23,6 23,12" />
  </svg>
)

const SearchIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
)

const EditIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
)

const HeartIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

// Animated counter component
function AnimatedCounter({ value, duration = 2000 }) {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    let start = 0
    const end = value
    const incrementTime = duration / value
    
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start >= end) {
        clearInterval(timer)
      }
    }, incrementTime)
    
    return () => clearInterval(timer)
  }, [value, duration])
  
  return <span>{count.toLocaleString()}</span>
}

// Floating book card component
function FloatingBook({ delay = 0, direction = 1, className = "" }) {
  return (
    <div 
      className={`absolute animate-float opacity-20 ${className}`}
      style={{ 
        animationDelay: `${delay}s`,
        animationDuration: `${3 + Math.random() * 2}s`
      }}
    >
      <div className="glass-light p-4 rounded-xl transform rotate-12 hover:rotate-0 transition-transform duration-500">
        <div className="w-16 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg shadow-lg flex items-center justify-center">
          <BookIcon size={24} className="text-white" />
        </div>
      </div>
    </div>
  )
}

// Background particles component
function BackgroundParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 50 }, (_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse-soft"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`
          }}
        />
      ))}
    </div>
  )
}

// Hero section component
function HeroSection({ isAuthenticated }) {
  return (
<section className="relative min-h-screen flex items-center justify-center overflow-hidden px-safe-left pr-safe-right pt-safe-top pb-16">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-pink-600 animate-pulse-soft" />
      
      {/* Background particles */}
      <BackgroundParticles />
      
      {/* Floating books */}
      <FloatingBook delay={0} className="top-20 left-10" />
      <FloatingBook delay={1} className="top-40 right-20" />
      <FloatingBook delay={2} className="bottom-32 left-32" />
      <FloatingBook delay={0.5} className="bottom-20 right-10" />
      <FloatingBook delay={1.5} className="top-1/3 left-1/4" />
      <FloatingBook delay={2.5} className="top-2/3 right-1/3" />
      
      {/* Main content */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 xs:px-6 text-center flex flex-col items-center justify-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 xs:mb-6 animate-fade-in leading-tight">
          <span className="bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-transparent">
            Discover & Review Your Favorite Books
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-purple-100 mb-6 xs:mb-8 animate-slide-up font-inter max-w-2xl mx-auto leading-relaxed px-2">
          Join thousands of readers sharing their thoughts, discovering new adventures, and building a community around the love of books.
        </p>
        
        <div className="flex flex-col xs:flex-row gap-3 xs:gap-4 justify-center items-center animate-scale-in w-full max-w-md mx-auto">
          <Link
            to={isAuthenticated ? "/books" : "/login"}
            className="btn-primary w-full xs:w-auto px-8 xs:px-10 py-4 text-base xs:text-lg font-semibold rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 min-w-[180px] text-center"
          >
            Explore Books
          </Link>
          {!isAuthenticated && (
            <Link
              to="/signup"
              className="w-full xs:w-auto px-8 xs:px-10 py-4 text-base xs:text-lg font-semibold rounded-2xl border-2 border-white/30 text-white hover:bg-white hover:text-purple-600 transition-all duration-300 backdrop-blur-sm min-w-[180px] text-center inline-flex items-center justify-center"
            >
              Get Started
            </Link>
          )}
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-4 xs:bottom-8 left-1/2 transform -translate-x-1/2 animate-float hidden xs:block">
        <div className="w-5 h-8 xs:w-6 xs:h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-0.5 h-2 xs:w-1 xs:h-3 bg-white/60 rounded-full mt-1.5 xs:mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

// Stats section component
function StatsSection() {
  const [stats, setStats] = useState({ booksCount: 0, reviewsCount: 0, usersCount: 0, averageRating: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats')
        const data = await res.json()
        setStats({
          booksCount: Number(data.booksCount || 0),
          reviewsCount: Number(data.reviewsCount || 0),
          usersCount: Number(data.usersCount || 0),
          averageRating: Number(data.averageRating || 0)
        })
      } catch (err) {
        console.error('Error fetching stats', err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const cards = [
    { icon: BookIcon, key: 'booksCount', label: 'Books Available', color: 'from-blue-500 to-purple-600' },
    { icon: StarIcon, key: 'reviewsCount', label: 'Reviews Shared', color: 'from-yellow-500 to-orange-600' },
    { icon: UsersIcon, key: 'usersCount', label: 'Active Readers', color: 'from-green-500 to-teal-600' },
    { icon: TrendingUpIcon, key: 'averageRating', label: 'Average Rating', color: 'from-pink-500 to-rose-600' }
  ]

  return (
    <section className="py-12 xs:py-16 md:py-20 px-4 xs:px-6 bg-primary relative">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 xs:gap-6 md:gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="glass rounded-2xl xs:rounded-3xl p-4 xs:p-6 md:p-8 text-center hover-lift animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 xs:w-14 xs:h-14 md:w-16 md:h-16 mx-auto mb-3 xs:mb-4 rounded-full bg-gradient-to-r ${card.color} flex items-center justify-center shadow-lg`}>
                <card.icon size={20} className="text-white xs:hidden" />
                <card.icon size={24} className="text-white hidden xs:block md:hidden" />
                <card.icon size={28} className="text-white hidden md:block" />
              </div>
              <div className="text-xl xs:text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1 xs:mb-2">
                {loading ? (
                  <span className="text-secondary">Loading...</span>
                ) : card.key === 'averageRating' ? (
                  <span>{stats.averageRating.toFixed(1)}</span>
                ) : (
                  <AnimatedCounter value={stats[card.key]} />
                )}
              </div>
              <p className="text-secondary font-medium text-xs xs:text-sm md:text-base">{card.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Features section component
function FeaturesSection() {
  const features = [
    {
      icon: SearchIcon,
      title: "Discover Books",
      description: "Browse through our vast collection of books across all genres. Find your next great read with personalized recommendations and detailed reviews.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: EditIcon,
      title: "Share Reviews",
      description: "Express your thoughts and opinions about the books you love. Help other readers discover their next favorite book through your insights.",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: HeartIcon,
      title: "Connect & Engage",
      description: "Join a vibrant community of book lovers. Follow other readers, discuss favorite books, and build lasting connections through literature.",
      color: "from-green-500 to-teal-600"
    }
  ]
  
  return (
    <section className="py-12 xs:py-16 md:py-24 px-4 xs:px-6 bg-secondary/5">
      <div className="container mx-auto">
        <div className="text-center mb-8 xs:mb-12 md:mb-16">
          <h2 className="text-responsive-2xl md:text-responsive-3xl font-bold text-primary mb-3 xs:mb-4 font-poppins">
            Why Choose BookHub?
          </h2>
          <p className="text-responsive-lg text-secondary max-w-2xl mx-auto px-4">
            Everything you need to discover, review, and share your love for books in one beautiful platform.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xs:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card p-6 xs:p-8 text-center hover-lift animate-slide-up group rounded-2xl xs:rounded-3xl"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`w-16 h-16 xs:w-18 xs:h-18 md:w-20 md:h-20 mx-auto mb-4 xs:mb-6 rounded-xl xs:rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={24} className="text-white xs:hidden" />
                <feature.icon size={28} className="text-white hidden xs:block md:hidden" />
                <feature.icon size={32} className="text-white hidden md:block" />
              </div>
              <h3 className="text-responsive-lg md:text-responsive-xl font-bold text-primary mb-3 xs:mb-4 font-poppins">
                {feature.title}
              </h3>
              <p className="text-secondary leading-relaxed text-sm xs:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Call to action section
function CTASection({ isAuthenticated }) {
  return (
    <section className="py-12 xs:py-16 md:py-24 px-4 xs:px-6 bg-gradient-to-r from-purple-600 to-indigo-600 relative overflow-hidden">
      <BackgroundParticles />
      
      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <h2 className="text-responsive-2xl md:text-responsive-3xl font-bold text-white mb-4 xs:mb-6 font-poppins">
          Ready to Start Your Reading Journey?
        </h2>
        <p className="text-responsive-lg text-purple-100 mb-6 xs:mb-8 max-w-2xl mx-auto px-4">
          Join thousands of book lovers who have already discovered their next favorite read through BookHub.
        </p>
        
        <div className="flex flex-col xs:flex-row gap-4 xs:gap-6 justify-center items-center max-w-md xs:max-w-none mx-auto">
          {!isAuthenticated && (
            <Link
              to="/signup"
              className="btn-primary w-full xs:w-auto px-8 xs:px-10 py-4 xs:py-5 text-base xs:text-lg font-semibold rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 min-w-[180px] xs:min-w-[200px] bg-white text-purple-600 hover:bg-gray-100 text-center"
            >
              Join Now
            </Link>
          )}
          <Link
            to="/books"
            className="w-full xs:w-auto px-8 xs:px-10 py-4 xs:py-5 text-base xs:text-lg font-semibold rounded-2xl border-2 border-white/30 text-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm min-w-[180px] xs:min-w-[200px] text-center inline-flex items-center justify-center"
          >
            Browse Books
          </Link>
        </div>
      </div>
    </section>
  )
}

// Main Landing component
export default function Landing() {
  const { isAuthenticated } = useAuth()
  useEffect(() => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth'
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto'
    }
  }, [])
  
  return (
    <div className="overflow-hidden">
      <HeroSection isAuthenticated={isAuthenticated} />
      <StatsSection />
      <FeaturesSection />
      <CTASection isAuthenticated={isAuthenticated} />
    </div>
  )
}