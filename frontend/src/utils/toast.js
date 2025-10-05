import toast from 'react-hot-toast'

// Custom toast helper functions with enhanced messaging and icons

/**
 * Show a success toast notification
 * @param {string} message - The success message to display
 * @param {Object} options - Additional toast options
 */
export const showSuccessToast = (message, options = {}) => {
  return toast.success(message, {
    duration: 3000,
    ...options,
    style: {
      ...options.style,
    }
  })
}

/**
 * Show an error toast notification
 * @param {string} message - The error message to display
 * @param {Object} options - Additional toast options
 */
export const showErrorToast = (message, options = {}) => {
  return toast.error(message, {
    duration: 4000, // Longer duration for errors
    ...options,
    style: {
      ...options.style,
    }
  })
}

/**
 * Show a loading toast notification
 * @param {string} message - The loading message to display
 * @param {Object} options - Additional toast options
 * @returns {string} toastId - ID to dismiss the loading toast
 */
export const showLoadingToast = (message, options = {}) => {
  return toast.loading(message, {
    duration: Infinity, // Don't auto-dismiss
    ...options,
    style: {
      ...options.style,
    }
  })
}

/**
 * Show an info toast notification
 * @param {string} message - The info message to display
 * @param {Object} options - Additional toast options
 */
export const showInfoToast = (message, options = {}) => {
  return toast(message, {
    duration: 3000,
    icon: 'ℹ️',
    ...options,
    style: {
      background: 'rgba(239, 246, 255, 0.95)', // blue-50 with opacity
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(59, 130, 246, 0.2)', // blue-500
      color: '#1e40af', // blue-800
      boxShadow: '0 8px 32px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.08)',
      ...options.style,
    }
  })
}

/**
 * Show a warning toast notification
 * @param {string} message - The warning message to display
 * @param {Object} options - Additional toast options
 */
export const showWarningToast = (message, options = {}) => {
  return toast(message, {
    duration: 4000,
    icon: '⚠️',
    ...options,
    style: {
      background: 'rgba(255, 251, 235, 0.95)', // amber-50 with opacity
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(245, 158, 11, 0.2)', // amber-500
      color: '#92400e', // amber-800
      boxShadow: '0 8px 32px rgba(245, 158, 11, 0.15), 0 2px 8px rgba(245, 158, 11, 0.08)',
      ...options.style,
    }
  })
}

/**
 * Dismiss a specific toast by ID
 * @param {string} toastId - The ID of the toast to dismiss
 */
export const dismissToast = (toastId) => {
  toast.dismiss(toastId)
}

/**
 * Dismiss all active toasts
 */
export const dismissAllToasts = () => {
  toast.dismiss()
}

/**
 * Update a loading toast to success
 * @param {string} toastId - The ID of the loading toast to update
 * @param {string} message - The success message
 */
export const updateToastToSuccess = (toastId, message) => {
  toast.success(message, { id: toastId })
}

/**
 * Update a loading toast to error
 * @param {string} toastId - The ID of the loading toast to update
 * @param {string} message - The error message
 */
export const updateToastToError = (toastId, message) => {
  toast.error(message, { id: toastId })
}

// Predefined messages for common actions
export const ToastMessages = {
  // Book operations
  BOOK_ADDED_SUCCESS: 'Book added successfully! 📚',
  BOOK_UPDATED_SUCCESS: 'Book updated successfully! ✏️',
  BOOK_DELETED_SUCCESS: 'Book deleted successfully! 🗑️',
  BOOK_LOAD_ERROR: 'Failed to load books. Please try again.',
  BOOK_ADD_ERROR: 'Failed to add book. Please check your details and try again.',
  BOOK_UPDATE_ERROR: 'Failed to update book. Please try again.',
  BOOK_DELETE_ERROR: 'Failed to delete book. Please try again.',

  // Review operations
  REVIEW_ADDED_SUCCESS: 'Review submitted successfully! ⭐',
  REVIEW_UPDATED_SUCCESS: 'Review updated successfully! ✏️',
  REVIEW_DELETED_SUCCESS: 'Review deleted successfully! 🗑️',
  REVIEW_LOAD_ERROR: 'Failed to load reviews. Please try again.',
  REVIEW_ADD_ERROR: 'Failed to submit review. Please try again.',
  REVIEW_UPDATE_ERROR: 'Failed to update review. Please try again.',
  REVIEW_DELETE_ERROR: 'Failed to delete review. Please try again.',

  // Authentication
  LOGIN_SUCCESS: 'Welcome back! You\'re now logged in. 👋',
  LOGOUT_SUCCESS: 'You\'ve been logged out successfully. See you soon! 👋',
  SIGNUP_SUCCESS: 'Account created successfully! Welcome to BookHub! 🎉',
  LOGIN_ERROR: 'Invalid credentials. Please check your email and password.',
  SIGNUP_ERROR: 'Failed to create account. Please try again.',
  AUTH_ERROR: 'Authentication failed. Please log in again.',

  // Profile operations
  PROFILE_UPDATED_SUCCESS: 'Profile updated successfully! ✅',
  PROFILE_UPDATE_ERROR: 'Failed to update profile. Please try again.',
  PASSWORD_CHANGED_SUCCESS: 'Password changed successfully! 🔐',
  PASSWORD_CHANGE_ERROR: 'Failed to change password. Please try again.',

  // General operations
  SAVE_SUCCESS: 'Changes saved successfully! ✅',
  SAVE_ERROR: 'Failed to save changes. Please try again.',
  LOAD_ERROR: 'Failed to load data. Please refresh the page.',
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  PERMISSION_ERROR: 'You don\'t have permission to perform this action.',

  // File operations
  FILE_UPLOAD_SUCCESS: 'File uploaded successfully! 📁',
  FILE_UPLOAD_ERROR: 'Failed to upload file. Please try again.',
  FILE_SIZE_ERROR: 'File size is too large. Please choose a smaller file.',
  FILE_TYPE_ERROR: 'Invalid file type. Please choose a valid file.',

  // Loading messages
  LOADING_BOOKS: 'Loading books...',
  LOADING_REVIEWS: 'Loading reviews...',
  LOADING_PROFILE: 'Loading profile...',
  SAVING_CHANGES: 'Saving changes...',
  UPLOADING_FILE: 'Uploading file...',
  PROCESSING: 'Processing...',
}

// Helper function to handle API errors and show appropriate toasts
export const handleApiError = (error, customMessage = null) => {
  console.error('API Error:', error)
  
  let message = customMessage || ToastMessages.LOAD_ERROR
  
  if (error.response) {
    // Server responded with an error status
    const status = error.response.status
    const serverMessage = error.response.data?.message || error.response.data?.error
    
    switch (status) {
      case 400:
        message = serverMessage || ToastMessages.VALIDATION_ERROR
        break
      case 401:
        message = ToastMessages.AUTH_ERROR
        break
      case 403:
        message = ToastMessages.PERMISSION_ERROR
        break
      case 404:
        message = 'Resource not found.'
        break
      case 500:
        message = 'Server error. Please try again later.'
        break
      default:
        message = serverMessage || `Error ${status}: Something went wrong.`
    }
  } else if (error.request) {
    // Network error
    message = ToastMessages.NETWORK_ERROR
  }
  
  showErrorToast(message)
}

// Helper function for async operations with loading toasts
export const withLoadingToast = async (
  asyncOperation,
  loadingMessage = ToastMessages.PROCESSING,
  successMessage = null,
  errorMessage = null
) => {
  const toastId = showLoadingToast(loadingMessage)
  
  try {
    const result = await asyncOperation()
    
    if (successMessage) {
      updateToastToSuccess(toastId, successMessage)
    } else {
      dismissToast(toastId)
    }
    
    return result
  } catch (error) {
    if (errorMessage) {
      updateToastToError(toastId, errorMessage)
    } else {
      dismissToast(toastId)
      handleApiError(error)
    }
    
    throw error
  }
}

// Export the base toast for custom usage
export { toast }

// Default export for convenience
export default {
  success: showSuccessToast,
  error: showErrorToast,
  loading: showLoadingToast,
  info: showInfoToast,
  warning: showWarningToast,
  dismiss: dismissToast,
  dismissAll: dismissAllToasts,
  messages: ToastMessages,
  handleApiError,
  withLoadingToast,
}