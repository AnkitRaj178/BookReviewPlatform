import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext.jsx'

// Lucide React Icons (inline SVGs)
const BookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
)

const UserIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const FileTextIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14,2 14,8 20,8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10,9 9,9 8,9" />
  </svg>
)

const TagIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2H2v10l9.5 9.5a2.5 2.5 0 0 0 3.54 0L22 14.5a2.5 2.5 0 0 0 0-3.54L12 2Z" />
    <path d="M7 7h.01" />
  </svg>
)

const CalendarIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)

const ArrowLeftIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15,18 9,12 15,6" />
  </svg>
)

const XIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const CheckIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20,6 9,17 4,12" />
  </svg>
)

const LoaderIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-spin">
    <line x1="12" y1="2" x2="12" y2="6" />
    <line x1="12" y1="18" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="6" y2="12" />
    <line x1="18" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
  </svg>
)

const ChevronDownIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6,9 12,15 18,9" />
  </svg>
)

// Genre options
const GENRE_OPTIONS = [
  { value: 'Fiction', label: 'Fiction' },
  { value: 'Non-Fiction', label: 'Non-Fiction' },
  { value: 'Mystery', label: 'Mystery' },
  { value: 'Romance', label: 'Romance' },
  { value: 'Sci-Fi', label: 'Science Fiction' },
  { value: 'Fantasy', label: 'Fantasy' },
  { value: 'Biography', label: 'Biography' },
  { value: 'History', label: 'History' },
  { value: 'Thriller', label: 'Thriller' },
  { value: 'Other', label: 'Other' }
]

// Normalize backend genre strings to match one of GENRE_OPTIONS values
function normalizeGenreToOptionValue(raw) {
  if (!raw) return ''
  const str = String(raw).trim().toLowerCase()
  // direct matches by label or value, case-insensitive
  const direct = GENRE_OPTIONS.find(opt => opt.value.toLowerCase() === str || opt.label.toLowerCase() === str)
  if (direct) return direct.value
  // common synonyms
  if (str === 'science fiction' || str === 'sci fi' || str === 'scifi' || str === 'sci-fi') return 'Sci-Fi'
  if (str === 'non fiction' || str === 'nonfiction' || str === 'non-fiction') return 'Non-Fiction'
  // title-case fallback if exists in options
  const titleCased = str.replace(/(^|\s|-)\w/g, (m) => m.toUpperCase())
  const fallback = GENRE_OPTIONS.find(opt => opt.value.toLowerCase() === titleCased.toLowerCase())
  return fallback ? fallback.value : ''
}

// Custom floating label input component
function FloatingLabelInput({ 
  id, 
  label, 
  type = 'text', 
  value, 
  onChange, 
  onBlur,
  error, 
  required = false, 
  icon: Icon, 
  className = '',
  min,
  max,
  inputRef,
  ...props 
}) {
  const [focused, setFocused] = useState(false)
  const hasValue = value && value.toString().trim().length > 0
  
  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
            <Icon size={20} />
          </div>
        )}
        <input
          ref={inputRef}
          id={id}
          type={type}
          value={value || ''}
          onChange={onChange}
          onBlur={(e) => {
            setFocused(false)
            onBlur?.(e)
          }}
          onFocus={() => setFocused(true)}
          min={min}
          max={max}
          className={`
            w-full px-4 py-4 ${Icon ? 'pl-12' : ''} 
            bg-white/50 dark:bg-gray-800/50 
            border-2 rounded-xl
            transition-all duration-200
            focus:outline-none focus:ring-0
            placeholder-transparent
            ${error ? 
              'border-red-500 shadow-lg shadow-red-500/20 animate-shake' : 
              focused ? 
                'border-blue-500 shadow-lg shadow-blue-500/20' : 
                'border-gray-200 dark:border-gray-700'
            }
          `}
          placeholder={label}
          {...props}
        />
        <label
          htmlFor={id}
          className={`
            absolute left-4 ${Icon ? 'left-12' : ''} 
            transition-all duration-200 pointer-events-none
            ${focused || hasValue ? 
              'top-2 text-xs font-medium text-blue-600 dark:text-blue-400' : 
              'top-1/2 -translate-y-1/2 text-gray-500'
            }
          `}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  )
}

// Custom floating label textarea component
function FloatingLabelTextarea({ 
  id, 
  label, 
  value, 
  onChange, 
  onBlur,
  error, 
  required = false, 
  maxLength = 1000,
  minLength = 20,
  icon: Icon, 
  className = '',
  ...props 
}) {
  const [focused, setFocused] = useState(false)
  const textareaRef = useRef(null)
  const hasValue = value && value.toString().trim().length > 0
  const charCount = value ? value.length : 0
  
  // Auto-expand textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.max(100, textareaRef.current.scrollHeight)}px`
    }
  }, [value])
  
  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-6 text-gray-400 z-10">
            <Icon size={20} />
          </div>
        )}
        <textarea
          ref={textareaRef}
          id={id}
          value={value || ''}
          onChange={onChange}
          onBlur={(e) => {
            setFocused(false)
            onBlur?.(e)
          }}
          onFocus={() => setFocused(true)}
          maxLength={maxLength}
          className={`
            w-full px-4 py-4 ${Icon ? 'pl-12' : ''} 
            bg-white/50 dark:bg-gray-800/50 
            border-2 rounded-xl
            transition-all duration-200
            focus:outline-none focus:ring-0
            placeholder-transparent
            resize-none
            min-h-[100px]
            ${error ? 
              'border-red-500 shadow-lg shadow-red-500/20 animate-shake' : 
              focused ? 
                'border-blue-500 shadow-lg shadow-blue-500/20' : 
                'border-gray-200 dark:border-gray-700'
            }
          `}
          placeholder={label}
          {...props}
        />
        <label
          htmlFor={id}
          className={`
            absolute left-4 ${Icon ? 'left-12' : ''} 
            transition-all duration-200 pointer-events-none
            ${focused || hasValue ? 
              'top-2 text-xs font-medium text-blue-600 dark:text-blue-400' : 
              'top-6 text-gray-500'
            }
          `}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      </div>
      
      <div className="flex justify-between items-center mt-1">
        {error && (
          <p className="text-red-500 text-sm animate-fade-in">
            {error}
          </p>
        )}
        <div className="ml-auto">
          <span className={`text-sm ${
            charCount < minLength ? 'text-red-500' : 
            charCount > maxLength * 0.9 ? 'text-yellow-500' : 
            'text-gray-500'
          }`}>
            {charCount}/{maxLength}
          </span>
        </div>
      </div>
    </div>
  )
}

// Custom dropdown component
function FloatingLabelSelect({ 
  id, 
  label, 
  value, 
  onChange, 
  onBlur,
  options, 
  error, 
  required = false, 
  icon: Icon, 
  className = '',
  ...props 
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [focused, setFocused] = useState(false)
  const hasValue = value && value.toString().trim().length > 0
  const selectedOption = options.find(opt => opt.value === value)
  
  const handleSelect = (option) => {
    onChange({ target: { value: option.value } })
    setIsOpen(false)
  }
  
  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
            <Icon size={20} />
          </div>
        )}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            // Delay to allow click on options
            setTimeout(() => {
              setFocused(false)
              setIsOpen(false)
              onBlur?.(e)
            }, 150)
          }}
          className={`
            w-full px-4 py-4 ${Icon ? 'pl-12' : ''} pr-10
            bg-white/50 dark:bg-gray-800/50 
            border-2 rounded-xl
            transition-all duration-200
            focus:outline-none focus:ring-0
            text-left
            ${error ? 
              'border-red-500 shadow-lg shadow-red-500/20 animate-shake' : 
              focused || isOpen ? 
                'border-blue-500 shadow-lg shadow-blue-500/20' : 
                'border-gray-200 dark:border-gray-700'
            }
          `}
        >
          <span className={hasValue ? 'text-gray-900 dark:text-gray-100' : 'text-transparent'}>
            {selectedOption?.label || label}
          </span>
        </button>
        
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <ChevronDownIcon className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
        
        <label
          className={`
            absolute left-4 ${Icon ? 'left-12' : ''} 
            transition-all duration-200 pointer-events-none
            ${focused || hasValue || isOpen ? 
              'top-2 text-xs font-medium text-blue-600 dark:text-blue-400' : 
              'top-1/2 -translate-y-1/2 text-gray-500'
            }
          `}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option)}
                className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150 first:rounded-t-xl last:rounded-b-xl"
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  )
}

// Main component
export default function AddEditBook() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { api } = useAuth()
  const isEditMode = Boolean(id)
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    genre: '',
    publishedYear: ''
  })
  
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(isEditMode)
  const [submitState, setSubmitState] = useState('idle') // idle, loading, success, error
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  
  const titleInputRef = useRef(null)
  
  // Load book data for edit mode
  useEffect(() => {
    if (isEditMode && id) {
      loadBookData()
    }
  }, [id, isEditMode])
  
  // Focus first input on mount
  useEffect(() => {
    if (!isEditMode && titleInputRef.current) {
      setTimeout(() => titleInputRef.current?.focus(), 100)
    }
  }, [isEditMode])
  
  // Warn about unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e.preventDefault()
        e.returnValue = ''
      }
    }
    
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [hasUnsavedChanges])
  
  const loadBookData = async () => {
    try {
      setInitialLoading(true)
      const response = await axios.get(`/api/books/${id}`)
      const book = response.data
      
      setFormData({
        title: book.title || '',
        author: book.author || '',
        description: book.description || '',
        genre: normalizeGenreToOptionValue(book.genre),
        publishedYear: book.publishedYear ? book.publishedYear.toString() : ''
      })
    } catch (err) {
      toast.error('Failed to load book data')
      navigate('/books')
    } finally {
      setInitialLoading(false)
    }
  }
  
  const validateField = (name, value) => {
    const currentYear = new Date().getFullYear()
    
    switch (name) {
      case 'title':
        if (!value.trim()) return 'Title is required'
        if (value.trim().length < 3) return 'Title must be at least 3 characters'
        return ''
        
      case 'author':
        if (!value.trim()) return 'Author is required'
        if (value.trim().length < 3) return 'Author must be at least 3 characters'
        return ''
        
      case 'description':
        if (!value.trim()) return 'Description is required'
        if (value.trim().length < 20) return 'Description must be at least 20 characters'
        if (value.length > 1000) return 'Description must not exceed 1000 characters'
        return ''
        
      case 'genre':
        if (!value) return 'Genre is required'
        return ''
        
      case 'publishedYear':
        if (!value) return 'Published year is required'
        const year = parseInt(value)
        if (isNaN(year)) return 'Please enter a valid year'
        if (year < 1000) return 'Year must be after 1000'
        if (year > currentYear) return `Year cannot be in the future (max: ${currentYear})`
        return ''
        
      default:
        return ''
    }
  }
  
  const handleInputChange = (field) => (e) => {
    const value = e.target.value
    setFormData(prev => ({ ...prev, [field]: value }))
    setHasUnsavedChanges(true)
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }
  
  const handleBlur = (field) => (e) => {
    const value = e.target.value
    const error = validateField(field, value)
    setErrors(prev => ({ ...prev, [field]: error }))
  }
  
  const validateForm = () => {
    const newErrors = {}
    
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field])
      if (error) newErrors[field] = error
    })
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast.error('Please fix the errors before submitting')
      return
    }
    
    try {
      setSubmitState('loading')
      setLoading(true)
      
      const submitData = {
        ...formData,
        publishedYear: parseInt(formData.publishedYear)
      }
      
      if (isEditMode) {
        await api.put(`/books/${id}`, submitData)
        toast.success('Book updated successfully!')
      } else {
        await api.post('/books', submitData)
        toast.success('Book added successfully!')
      }
      
      setSubmitState('success')
      setHasUnsavedChanges(false)
      
      // Navigate after brief success state
      setTimeout(() => {
        if (isEditMode) {
          navigate(`/books/${id}`)
        } else {
          navigate('/books')
        }
      }, 1000)
      
    } catch (err) {
      setSubmitState('error')
      toast.error(err.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'add'} book`)
      
      // Reset submit state after error
      setTimeout(() => setSubmitState('idle'), 2000)
    } finally {
      setLoading(false)
    }
  }
  
  const handleCancel = () => {
    if (hasUnsavedChanges) {
      const confirmed = window.confirm('You have unsaved changes. Are you sure you want to leave?')
      if (!confirmed) return
    }
    
    navigate(-1)
  }
  
  if (initialLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <LoaderIcon size={32} className="mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600 dark:text-gray-300">Loading book data...</p>
        </div>
      </div>
    )
  }
  
  const currentYear = new Date().getFullYear()
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <button
            onClick={handleCancel}
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 mb-6"
          >
            <ArrowLeftIcon size={20} />
            Back
          </button>
          
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {isEditMode ? 'Edit Book' : 'Add New Book'}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            {isEditMode ? 'Update book information' : 'Share a great read with the community'}
          </p>
        </div>
        
        {/* Form Container */}
        <div className="backdrop-blur-sm bg-white/70 dark:bg-gray-800/70 rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/20 p-8 animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <FloatingLabelInput
              inputRef={titleInputRef}
              id="title"
              label="Book Title"
              value={formData.title}
              onChange={handleInputChange('title')}
              onBlur={handleBlur('title')}
              error={errors.title}
              required
              icon={BookIcon}
            />
            
            {/* Author */}
            <FloatingLabelInput
              id="author"
              label="Author Name"
              value={formData.author}
              onChange={handleInputChange('author')}
              onBlur={handleBlur('author')}
              error={errors.author}
              required
              icon={UserIcon}
            />
            
            {/* Description */}
            <FloatingLabelTextarea
              id="description"
              label="Description"
              value={formData.description}
              onChange={handleInputChange('description')}
              onBlur={handleBlur('description')}
              error={errors.description}
              required
              maxLength={1000}
              minLength={20}
              icon={FileTextIcon}
            />
            
            {/* Genre and Year Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Genre (native controlled select) */}
              <div className="relative">
                <label className="block text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
                  Genre<span className="text-red-500 ml-1">*</span>
                </label>
                <div className="relative">
                  <select
                    id="genre"
                    name="genre"
                    value={formData.genre}
                    onChange={(e) => {
                      handleInputChange('genre')(e)
                    }}
                    onBlur={handleBlur('genre')}
                    className="w-full px-4 py-4 bg-white/50 dark:bg-gray-800/50 border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-0 focus:border-blue-500 dark:focus:border-blue-400 border-gray-200 dark:border-gray-700 appearance-none"
                  >
                    <option value="">Select Genre</option>
                    {GENRE_OPTIONS.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronDownIcon />
                  </div>
                </div>
                {errors.genre && (
                  <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.genre}</p>
                )}
              </div>
              
              {/* Published Year */}
              <FloatingLabelInput
                id="publishedYear"
                label="Published Year"
                type="number"
                value={formData.publishedYear}
                onChange={handleInputChange('publishedYear')}
                onBlur={handleBlur('publishedYear')}
                error={errors.publishedYear}
                required
                icon={CalendarIcon}
                min="1000"
                max={currentYear.toString()}
              />
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-4 justify-end pt-6 border-t border-gray-200 dark:border-gray-600">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 flex items-center gap-2"
              >
                <XIcon size={18} />
                Cancel
              </button>
              
              <button
                type="submit"
                disabled={loading || submitState === 'success'}
                className={`
                  px-8 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 min-w-[140px] justify-center
                  ${submitState === 'success' ? 
                    'bg-green-500 text-white' :
                    submitState === 'error' ? 
                    'bg-red-500 text-white' :
                    'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700'
                  }
                  ${loading || submitState === 'success' ? 'cursor-not-allowed opacity-90' : 'shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40'}
                `}
              >
                {submitState === 'loading' && <LoaderIcon size={18} />}
                {submitState === 'success' && <CheckIcon size={18} />}
                {submitState === 'idle' && (isEditMode ? 'Update Book' : 'Add Book')}
                {submitState === 'loading' && 'Saving...'}
                {submitState === 'success' && 'Saved!'}
                {submitState === 'error' && 'Try Again'}
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* Custom Styles for Animations */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
          20%, 40%, 60%, 80% { transform: translateX(2px); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}


