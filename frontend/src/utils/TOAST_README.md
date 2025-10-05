# Toast Notification System

Professional toast notification system using react-hot-toast with glassmorphism styling and dark mode support.

## 🎨 Features

- **Glassmorphism Styling**: Modern glass effect with backdrop blur
- **Dark Mode Support**: Automatic adaptation to light/dark themes  
- **Smooth Animations**: Slide-in effects with icon animations
- **Progress Indicators**: Visual progress bars for auto-dismiss
- **Responsive Design**: Mobile-friendly with adaptive layouts
- **Accessibility**: Respects `prefers-reduced-motion`
- **Loading States**: Loading → Success/Error flow
- **Predefined Messages**: Consistent messaging across the app

## 🚀 Installation

The system is already set up! If you need to install react-hot-toast:

```bash
npm install react-hot-toast
```

## 📦 Files Structure

```
src/
├── components/
│   └── Toast.jsx          # Toast configuration
├── utils/
│   ├── toast.js           # Helper functions
│   └── TOAST_README.md    # This file
├── pages/
│   └── ToastDemo.jsx      # Demo page
├── main.jsx               # CustomToaster integration
└── index.css              # Toast styles
```

## 🎯 Quick Start

### Basic Usage

```jsx
import { showSuccessToast, showErrorToast, ToastMessages } from '../utils/toast.js'

// Simple success toast
showSuccessToast('Operation completed successfully!')

// Simple error toast
showErrorToast('Something went wrong!')

// Using predefined messages
showSuccessToast(ToastMessages.BOOK_ADDED_SUCCESS)
showErrorToast(ToastMessages.BOOK_LOAD_ERROR)
```

### Loading States

```jsx
import { showLoadingToast, updateToastToSuccess, updateToastToError } from '../utils/toast.js'

// Show loading toast
const toastId = showLoadingToast('Processing...')

// Later, update to success
updateToastToSuccess(toastId, 'Completed successfully!')

// Or update to error
updateToastToError(toastId, 'Operation failed!')
```

### Async Operations (Recommended)

```jsx
import { withLoadingToast, ToastMessages } from '../utils/toast.js'

const result = await withLoadingToast(
  async () => {
    const response = await api.post('/books', bookData)
    return response.data
  },
  ToastMessages.SAVING_CHANGES,      // Loading message
  ToastMessages.BOOK_ADDED_SUCCESS,  // Success message
  ToastMessages.BOOK_ADD_ERROR       // Error message (optional)
)
```

## 📋 Available Functions

### Core Functions

#### `showSuccessToast(message, options?)`
Shows a success toast with checkmark icon.
```jsx
showSuccessToast('Book added successfully! 📚')
showSuccessToast('Custom message', { duration: 5000 })
```

#### `showErrorToast(message, options?)`
Shows an error toast with X icon.
```jsx
showErrorToast('Failed to load data')
showErrorToast('Custom error', { duration: 6000 })
```

#### `showLoadingToast(message, options?)`
Shows a loading toast with spinner (doesn't auto-dismiss).
```jsx
const toastId = showLoadingToast('Processing...')
```

#### `showInfoToast(message, options?)`
Shows an info toast with info icon.
```jsx
showInfoToast('This is informational')
```

#### `showWarningToast(message, options?)`
Shows a warning toast with warning icon.
```jsx
showWarningToast('Please save your changes')
```

### Management Functions

#### `dismissToast(toastId)`
Dismisses a specific toast by ID.
```jsx
dismissToast(toastId)
```

#### `dismissAllToasts()`
Dismisses all active toasts.
```jsx
dismissAllToasts()
```

#### `updateToastToSuccess(toastId, message)`
Updates a loading toast to success.
```jsx
updateToastToSuccess(toastId, 'Operation completed!')
```

#### `updateToastToError(toastId, message)`
Updates a loading toast to error.
```jsx
updateToastToError(toastId, 'Operation failed!')
```

### Advanced Functions

#### `withLoadingToast(asyncOperation, loadingMsg?, successMsg?, errorMsg?)`
Wraps an async operation with automatic loading states.
```jsx
const result = await withLoadingToast(
  () => api.post('/books', data),
  'Creating book...',
  'Book created successfully!',
  'Failed to create book'
)
```

#### `handleApiError(error, customMessage?)`
Handles API errors and shows appropriate toast.
```jsx
try {
  await api.post('/books', data)
} catch (error) {
  handleApiError(error)
}
```

## 📝 Predefined Messages

Use `ToastMessages` for consistent messaging:

### Book Operations
```jsx
ToastMessages.BOOK_ADDED_SUCCESS     // 'Book added successfully! 📚'
ToastMessages.BOOK_UPDATED_SUCCESS   // 'Book updated successfully! ✏️'
ToastMessages.BOOK_DELETED_SUCCESS   // 'Book deleted successfully! 🗑️'
ToastMessages.BOOK_LOAD_ERROR        // 'Failed to load books. Please try again.'
ToastMessages.BOOK_ADD_ERROR         // 'Failed to add book. Please check your details...'
ToastMessages.BOOK_UPDATE_ERROR      // 'Failed to update book. Please try again.'
ToastMessages.BOOK_DELETE_ERROR      // 'Failed to delete book. Please try again.'
```

### Review Operations
```jsx
ToastMessages.REVIEW_ADDED_SUCCESS   // 'Review submitted successfully! ⭐'
ToastMessages.REVIEW_UPDATED_SUCCESS // 'Review updated successfully! ✏️'
ToastMessages.REVIEW_DELETED_SUCCESS // 'Review deleted successfully! 🗑️'
ToastMessages.REVIEW_LOAD_ERROR      // 'Failed to load reviews. Please try again.'
ToastMessages.REVIEW_ADD_ERROR       // 'Failed to submit review. Please try again.'
```

### Authentication
```jsx
ToastMessages.LOGIN_SUCCESS          // 'Welcome back! You\'re now logged in. 👋'
ToastMessages.LOGOUT_SUCCESS         // 'You\'ve been logged out successfully. See you soon! 👋'
ToastMessages.SIGNUP_SUCCESS         // 'Account created successfully! Welcome to BookHub! 🎉'
ToastMessages.LOGIN_ERROR            // 'Invalid credentials. Please check your email and password.'
ToastMessages.SIGNUP_ERROR           // 'Failed to create account. Please try again.'
ToastMessages.AUTH_ERROR             // 'Authentication failed. Please log in again.'
```

### General Operations
```jsx
ToastMessages.SAVE_SUCCESS           // 'Changes saved successfully! ✅'
ToastMessages.SAVE_ERROR             // 'Failed to save changes. Please try again.'
ToastMessages.LOAD_ERROR             // 'Failed to load data. Please refresh the page.'
ToastMessages.NETWORK_ERROR          // 'Network error. Please check your connection and try again.'
ToastMessages.VALIDATION_ERROR       // 'Please check your input and try again.'
ToastMessages.PERMISSION_ERROR       // 'You don\'t have permission to perform this action.'
```

### Loading Messages
```jsx
ToastMessages.LOADING_BOOKS          // 'Loading books...'
ToastMessages.LOADING_REVIEWS        // 'Loading reviews...'
ToastMessages.LOADING_PROFILE        // 'Loading profile...'
ToastMessages.SAVING_CHANGES         // 'Saving changes...'
ToastMessages.PROCESSING             // 'Processing...'
```

## 🎨 Custom Styling

### Duration Options
```jsx
showSuccessToast('Message', { duration: 5000 })  // 5 seconds
showErrorToast('Message', { duration: Infinity }) // Never auto-dismiss
```

### Custom Styles
```jsx
showSuccessToast('Message', {
  style: {
    border: '2px solid #10b981',
    padding: '20px',
    fontSize: '16px',
  }
})
```

### Custom Icons
```jsx
showInfoToast('Message', { icon: '🔔' })
showWarningToast('Message', { icon: '🚨' })
```

## 🔧 Configuration

The toast system is configured in `src/components/Toast.jsx`:

### Default Settings
- **Position**: `top-right`
- **Duration**: 3000ms (success/info), 4000ms (error/warning), ∞ (loading)
- **Max Width**: 400px
- **Min Width**: 300px
- **Animations**: Slide-in from right with scale effect

### Mobile Responsive
On mobile devices (< 640px):
- Full width toasts
- Positioned with 16px margin
- Adjusted for touch interfaces

## 🌙 Dark Mode Support

Dark mode is automatically handled via CSS classes:

### Light Theme Colors
- Background: `rgba(255, 255, 255, 0.95)`
- Success: `rgba(236, 253, 245, 0.95)` (emerald-50)
- Error: `rgba(254, 242, 242, 0.95)` (red-50)
- Loading: `rgba(239, 246, 255, 0.95)` (blue-50)

### Dark Theme Colors
- Background: `rgba(30, 41, 59, 0.95)` (slate-800)
- Success: `rgba(6, 78, 59, 0.95)` (emerald-900)
- Error: `rgba(127, 29, 29, 0.95)` (red-900)
- Loading: `rgba(30, 58, 138, 0.95)` (blue-900)

## 📱 Real-world Examples

### Form Submission
```jsx
import { withLoadingToast, ToastMessages } from '../utils/toast.js'

const handleSubmit = async (formData) => {
  try {
    await withLoadingToast(
      () => api.post('/books', formData),
      ToastMessages.SAVING_CHANGES,
      ToastMessages.BOOK_ADDED_SUCCESS,
      ToastMessages.BOOK_ADD_ERROR
    )
    navigate('/books')
  } catch (error) {
    // Error already handled by withLoadingToast
  }
}
```

### Data Loading with Error Handling
```jsx
import { showErrorToast, handleApiError, ToastMessages } from '../utils/toast.js'

const loadBooks = async () => {
  try {
    const response = await api.get('/books')
    setBooks(response.data)
  } catch (error) {
    handleApiError(error, ToastMessages.BOOK_LOAD_ERROR)
  }
}
```

### User Authentication
```jsx
import { showSuccessToast, showErrorToast, ToastMessages } from '../utils/toast.js'

const handleLogin = async (credentials) => {
  try {
    await login(credentials)
    showSuccessToast(ToastMessages.LOGIN_SUCCESS)
    navigate('/dashboard')
  } catch (error) {
    showErrorToast(error.response?.data?.message || ToastMessages.LOGIN_ERROR)
  }
}
```

### File Upload with Progress
```jsx
import { showLoadingToast, updateToastToSuccess, updateToastToError } from '../utils/toast.js'

const handleFileUpload = async (file) => {
  const toastId = showLoadingToast(ToastMessages.UPLOADING_FILE)
  
  try {
    await uploadFile(file)
    updateToastToSuccess(toastId, ToastMessages.FILE_UPLOAD_SUCCESS)
  } catch (error) {
    updateToastToError(toastId, ToastMessages.FILE_UPLOAD_ERROR)
  }
}
```

## ♿ Accessibility

### Reduced Motion Support
Users with `prefers-reduced-motion: reduce` will see:
- No entrance/exit animations
- No icon animations
- No hover transforms

### Screen Reader Support
- Toasts are announced by screen readers
- Proper ARIA attributes are automatically applied
- High contrast ratios in both themes

## 🧪 Testing

View all toast types in action:
1. Navigate to `/toast-demo` (add route in App.jsx)
2. Test different types and configurations
3. Toggle dark mode to see theme adaptation
4. Test on mobile devices for responsiveness

### Example Route Addition
```jsx
// In App.jsx
import ToastDemo from './pages/ToastDemo.jsx'

// Add to routes
<Route path="/toast-demo" element={<ToastDemo />} />
```

## 🎭 Animation Details

### Entrance Animation
- Slide in from right (100% → 0%)
- Scale up (0.8 → 1.0)
- Fade in (0 → 1)
- Duration: 350ms
- Easing: `cubic-bezier(0.21, 1.02, 0.73, 1)`

### Exit Animation
- Slide out to right (0% → 100%)
- Scale down (1.0 → 0.8)
- Fade out (1 → 0)
- Duration: 400ms
- Easing: `cubic-bezier(0.06, 0.71, 0.55, 1)`

### Icon Animations
- Success: Scale in with delay
- Error: Scale in with rotation
- Loading: Continuous rotation

### Progress Bar
- Animated scaleX from 1 to 0
- Follows toast duration
- Gradient purple-to-indigo color

## 💡 Tips & Best Practices

1. **Use Predefined Messages**: Always prefer `ToastMessages` constants
2. **Handle Loading States**: Use `withLoadingToast` for async operations
3. **Don't Overuse**: Avoid showing multiple toasts simultaneously
4. **Error Context**: Provide helpful error messages with next steps
5. **Consistent Timing**: Stick to default durations unless necessary
6. **Mobile Testing**: Always test on mobile devices
7. **Screen Reader Testing**: Test with screen readers enabled

## 🔄 Migration Guide

If migrating from the old toast system:

### Before
```jsx
import toast from 'react-hot-toast'
toast.success('Success!')
toast.error('Error!')
```

### After  
```jsx
import { showSuccessToast, showErrorToast, ToastMessages } from '../utils/toast.js'
showSuccessToast(ToastMessages.BOOK_ADDED_SUCCESS)
showErrorToast(ToastMessages.BOOK_ADD_ERROR)
```

## 📄 License

Part of the BookHub application. Same license terms apply.

---

For live examples and interactive testing, visit the **Toast Demo** page!