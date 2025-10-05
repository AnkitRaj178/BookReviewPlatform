import { useState } from 'react'
import { 
  showSuccessToast, 
  showErrorToast, 
  showLoadingToast, 
  showInfoToast, 
  showWarningToast,
  updateToastToSuccess,
  updateToastToError,
  dismissToast,
  dismissAllToasts,
  withLoadingToast,
  ToastMessages
} from '../utils/toast.js'

// Demo toast showcase page
export default function ToastDemo() {
  const [loadingToastId, setLoadingToastId] = useState(null)

  // Simple toast examples
  const showSuccess = () => {
    showSuccessToast(ToastMessages.BOOK_ADDED_SUCCESS)
  }

  const showError = () => {
    showErrorToast(ToastMessages.BOOK_LOAD_ERROR)
  }

  const showInfo = () => {
    showInfoToast('This is an informational message about the system.')
  }

  const showWarning = () => {
    showWarningToast('Please save your changes before navigating away.')
  }

  const showCustomSuccess = () => {
    showSuccessToast('Custom success message with emoji! 🎉', {
      duration: 5000,
      style: {
        border: '2px solid #10b981',
      }
    })
  }

  const showCustomError = () => {
    showErrorToast('Oops! Something went terribly wrong! 😱', {
      duration: 6000,
      style: {
        border: '2px solid #ef4444',
      }
    })
  }

  // Loading toast example
  const showLoading = () => {
    const toastId = showLoadingToast(ToastMessages.LOADING_BOOKS)
    setLoadingToastId(toastId)
  }

  const updateToSuccess = () => {
    if (loadingToastId) {
      updateToastToSuccess(loadingToastId, ToastMessages.BOOK_ADDED_SUCCESS)
      setLoadingToastId(null)
    }
  }

  const updateToError = () => {
    if (loadingToastId) {
      updateToastToError(loadingToastId, ToastMessages.BOOK_LOAD_ERROR)
      setLoadingToastId(null)
    }
  }

  const dismissCurrent = () => {
    if (loadingToastId) {
      dismissToast(loadingToastId)
      setLoadingToastId(null)
    }
  }

  // Advanced example with async operation
  const handleAsyncOperation = () => {
    withLoadingToast(
      () => {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({ success: true })
          }, 3000)
        })
      },
      ToastMessages.PROCESSING,
      'Async operation completed successfully! 🚀',
      'Async operation failed! Please try again.'
    ).catch(() => {
      // Handle error if needed
    })
  }

  const handleAsyncError = () => {
    withLoadingToast(
      () => {
        return new Promise((_, reject) => {
          setTimeout(() => {
            reject(new Error('Simulated error'))
          }, 2000)
        })
      },
      'Processing data...',
      'Should not see this',
      'Operation failed after processing! 💥'
    ).catch(() => {
      // Handle error if needed
    })
  }

  // Multiple toasts
  const showMultiple = () => {
    showInfoToast('First notification')
    setTimeout(() => showWarningToast('Second notification'), 500)
    setTimeout(() => showSuccessToast('Third notification'), 1000)
    setTimeout(() => showErrorToast('Fourth notification'), 1500)
  }

  const clearAll = () => {
    dismissAllToasts()
    setLoadingToastId(null)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 font-poppins">
          Toast Notifications Demo
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Showcase of the professional toast notification system with glassmorphism styling and dark mode support.
        </p>
      </div>

      {/* Demo Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Basic Toasts */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            ✅ Basic Toasts
          </h3>
          <div className="space-y-3">
            <button
              onClick={showSuccess}
              className="w-full px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Show Success
            </button>
            <button
              onClick={showError}
              className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Show Error
            </button>
            <button
              onClick={showInfo}
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Show Info
            </button>
            <button
              onClick={showWarning}
              className="w-full px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Show Warning
            </button>
          </div>
        </div>

        {/* Custom Toasts */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            🎨 Custom Styling
          </h3>
          <div className="space-y-3">
            <button
              onClick={showCustomSuccess}
              className="w-full px-4 py-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-lg transition-all duration-200 font-medium"
            >
              Custom Success
            </button>
            <button
              onClick={showCustomError}
              className="w-full px-4 py-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-lg transition-all duration-200 font-medium"
            >
              Custom Error
            </button>
            <button
              onClick={showMultiple}
              className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all duration-200 font-medium"
            >
              Show Multiple
            </button>
            <button
              onClick={clearAll}
              className="w-full px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Loading Toasts */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            ⏳ Loading States
          </h3>
          <div className="space-y-3">
            <button
              onClick={showLoading}
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Show Loading
            </button>
            <button
              onClick={updateToSuccess}
              disabled={!loadingToastId}
              className="w-full px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Update to Success
            </button>
            <button
              onClick={updateToError}
              disabled={!loadingToastId}
              className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Update to Error
            </button>
            <button
              onClick={dismissCurrent}
              disabled={!loadingToastId}
              className="w-full px-4 py-2 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Dismiss Loading
            </button>
          </div>
        </div>
      </div>

      {/* Advanced Examples */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          🚀 Advanced Examples
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Async Operations with Loading States
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Demonstrates automatic loading → success/error flow
            </p>
            <div className="space-y-3">
              <button
                onClick={handleAsyncOperation}
                className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg transition-all duration-200 font-medium"
              >
                Async Success (3s)
              </button>
              <button
                onClick={handleAsyncError}
                className="w-full px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-lg transition-all duration-200 font-medium"
              >
                Async Error (2s)
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Predefined Messages
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Using consistent messages from ToastMessages object
            </p>
            <div className="bg-gray-50 dark:bg-slate-900/50 rounded-lg p-4">
              <pre className="text-xs text-gray-600 dark:text-gray-300 overflow-x-auto">
{`// Examples from ToastMessages:
BOOK_ADDED_SUCCESS: 'Book added successfully! 📚'
REVIEW_ADDED_SUCCESS: 'Review submitted successfully! ⭐'
LOGIN_SUCCESS: 'Welcome back! You're now logged in. 👋'
NETWORK_ERROR: 'Network error. Please check your connection...'`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl">🎨</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
            Glassmorphism
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Modern glass effect with backdrop blur and transparency
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl">🌙</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
            Dark Mode
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Automatic adaptation to light and dark themes
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl">⚡</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
            Smooth Animations
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Slide-in effects with icon animations
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl">♿</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
            Accessible
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Respects reduced motion preferences
          </p>
        </div>
      </div>

      {/* Usage Code Examples */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          💻 Usage Examples
        </h3>
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Basic Usage
            </h4>
            <div className="bg-gray-50 dark:bg-slate-900/50 rounded-lg p-4">
              <pre className="text-sm text-gray-600 dark:text-gray-300 overflow-x-auto">
{`import { showSuccessToast, showErrorToast, ToastMessages } from '../utils/toast.js'

// Simple usage
showSuccessToast('Operation completed!')
showErrorToast('Something went wrong!')

// Using predefined messages
showSuccessToast(ToastMessages.BOOK_ADDED_SUCCESS)
showErrorToast(ToastMessages.BOOK_LOAD_ERROR)`}
              </pre>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Async Operations with Loading
            </h4>
            <div className="bg-gray-50 dark:bg-slate-900/50 rounded-lg p-4">
              <pre className="text-sm text-gray-600 dark:text-gray-300 overflow-x-auto">
{`import { withLoadingToast, ToastMessages } from '../utils/toast.js'

// Automatic loading → success/error flow
const result = await withLoadingToast(
  async () => {
    const response = await api.post('/books', bookData)
    return response.data
  },
  ToastMessages.SAVING_CHANGES,    // Loading message
  ToastMessages.BOOK_ADDED_SUCCESS, // Success message  
  ToastMessages.BOOK_ADD_ERROR      // Error message
)`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}