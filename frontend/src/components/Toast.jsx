import { Toaster } from 'react-hot-toast'

// Custom Toast Configuration Component
export default function CustomToaster() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      containerClassName="toast-container"
      containerStyle={{
        top: 20,
        right: 20,
      }}
      toastOptions={{
        // Default options
        duration: 3000,
        className: '',
        style: {
          // Base glassmorphism styles
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)', // Safari support
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '16px',
          padding: '16px 20px',
          fontSize: '14px',
          fontWeight: '500',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1), 0 2px 8px rgba(0, 0, 0, 0.08)',
          color: '#374151', // gray-700
          maxWidth: '400px',
          minWidth: '300px',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          lineHeight: '1.5',
          wordBreak: 'break-word',
        },

        // Success toast styles
        success: {
          duration: 3000,
          style: {
            background: 'rgba(236, 253, 245, 0.95)', // emerald-50 with opacity
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(16, 185, 129, 0.2)', // emerald-500
            color: '#065f46', // emerald-800
            boxShadow: '0 8px 32px rgba(16, 185, 129, 0.15), 0 2px 8px rgba(16, 185, 129, 0.08)',
          },
          iconTheme: {
            primary: '#10b981', // emerald-500
            secondary: '#ffffff',
          },
        },

        // Error toast styles
        error: {
          duration: 4000, // Slightly longer for errors
          style: {
            background: 'rgba(254, 242, 242, 0.95)', // red-50 with opacity
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(239, 68, 68, 0.2)', // red-500
            color: '#991b1b', // red-800
            boxShadow: '0 8px 32px rgba(239, 68, 68, 0.15), 0 2px 8px rgba(239, 68, 68, 0.08)',
          },
          iconTheme: {
            primary: '#ef4444', // red-500
            secondary: '#ffffff',
          },
        },

        // Loading toast styles
        loading: {
          duration: Infinity, // Don't auto-dismiss loading toasts
          style: {
            background: 'rgba(239, 246, 255, 0.95)', // blue-50 with opacity
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(59, 130, 246, 0.2)', // blue-500
            color: '#1e40af', // blue-800
            boxShadow: '0 8px 32px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.08)',
          },
          iconTheme: {
            primary: '#3b82f6', // blue-500
            secondary: '#ffffff',
          },
        },
      }}
    />
  )
}

// Dark mode styles (applied via CSS)
export const toastDarkModeStyles = `
  /* Dark mode toast styles */
  .dark .toast-container [data-hot-toast] {
    background: rgba(30, 41, 59, 0.95) !important; /* slate-800 with opacity */
    border: 1px solid rgba(51, 65, 85, 0.3) !important; /* slate-700 */
    color: #f1f5f9 !important; /* slate-100 */
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 2px 8px rgba(0, 0, 0, 0.2) !important;
  }

  /* Dark mode success toasts */
  .dark .toast-container [data-hot-toast][data-type="success"] {
    background: rgba(6, 78, 59, 0.95) !important; /* emerald-900 with opacity */
    border: 1px solid rgba(16, 185, 129, 0.3) !important; /* emerald-500 */
    color: #a7f3d0 !important; /* emerald-200 */
    box-shadow: 0 8px 32px rgba(16, 185, 129, 0.2), 0 2px 8px rgba(16, 185, 129, 0.1) !important;
  }

  /* Dark mode error toasts */
  .dark .toast-container [data-hot-toast][data-type="error"] {
    background: rgba(127, 29, 29, 0.95) !important; /* red-900 with opacity */
    border: 1px solid rgba(239, 68, 68, 0.3) !important; /* red-500 */
    color: #fecaca !important; /* red-200 */
    box-shadow: 0 8px 32px rgba(239, 68, 68, 0.2), 0 2px 8px rgba(239, 68, 68, 0.1) !important;
  }

  /* Dark mode loading toasts */
  .dark .toast-container [data-hot-toast][data-type="loading"] {
    background: rgba(30, 58, 138, 0.95) !important; /* blue-900 with opacity */
    border: 1px solid rgba(59, 130, 246, 0.3) !important; /* blue-500 */
    color: #bfdbfe !important; /* blue-200 */
    box-shadow: 0 8px 32px rgba(59, 130, 246, 0.2), 0 2px 8px rgba(59, 130, 246, 0.1) !important;
  }

  /* Toast animations */
  .toast-container [data-hot-toast] {
    animation: toast-enter 0.35s cubic-bezier(0.21, 1.02, 0.73, 1) forwards;
    transform: translateX(100%);
    opacity: 0;
  }

  .toast-container [data-hot-toast][data-visible="true"] {
    animation: toast-enter 0.35s cubic-bezier(0.21, 1.02, 0.73, 1) forwards;
  }

  .toast-container [data-hot-toast][data-visible="false"] {
    animation: toast-exit 0.4s cubic-bezier(0.06, 0.71, 0.55, 1) forwards;
  }

  @keyframes toast-enter {
    0% {
      transform: translateX(100%) scale(0.8);
      opacity: 0;
    }
    100% {
      transform: translateX(0) scale(1);
      opacity: 1;
    }
  }

  @keyframes toast-exit {
    0% {
      transform: translateX(0) scale(1);
      opacity: 1;
    }
    100% {
      transform: translateX(100%) scale(0.8);
      opacity: 0;
    }
  }

  /* Progress bar styling */
  .toast-container [data-hot-toast] [data-progress] {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, rgba(99, 102, 241, 0.8), rgba(147, 51, 234, 0.8));
    border-radius: 0 0 16px 16px;
    transform-origin: left;
    animation: toast-progress linear;
  }

  @keyframes toast-progress {
    0% {
      transform: scaleX(1);
    }
    100% {
      transform: scaleX(0);
    }
  }

  /* Custom icon styles */
  .toast-container [data-hot-toast] > div:first-child {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    margin-right: 12px;
    flex-shrink: 0;
  }

  /* Success checkmark animation */
  .toast-container [data-hot-toast][data-type="success"] svg {
    animation: toast-success-icon 0.3s ease-out 0.15s both;
  }

  @keyframes toast-success-icon {
    0% {
      transform: scale(0);
    }
    100% {
      transform: scale(1);
    }
  }

  /* Error X animation */
  .toast-container [data-hot-toast][data-type="error"] svg {
    animation: toast-error-icon 0.3s ease-out 0.15s both;
  }

  @keyframes toast-error-icon {
    0% {
      transform: scale(0) rotate(-180deg);
    }
    100% {
      transform: scale(1) rotate(0deg);
    }
  }

  /* Loading spinner animation */
  .toast-container [data-hot-toast][data-type="loading"] svg {
    animation: toast-loading-spin 1s linear infinite;
  }

  @keyframes toast-loading-spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  /* Hover effects */
  .toast-container [data-hot-toast]:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1) !important;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .dark .toast-container [data-hot-toast]:hover {
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3) !important;
  }

  /* Mobile responsive adjustments */
  @media (max-width: 640px) {
    .toast-container {
      left: 16px !important;
      right: 16px !important;
      top: 16px !important;
    }
    
    .toast-container [data-hot-toast] {
      min-width: unset !important;
      max-width: unset !important;
      width: 100% !important;
      margin: 0 !important;
    }
  }

  /* Accessibility improvements */
  @media (prefers-reduced-motion: reduce) {
    .toast-container [data-hot-toast] {
      animation: none !important;
      transform: none !important;
      transition: none !important;
    }
    
    .toast-container [data-hot-toast] svg {
      animation: none !important;
    }
  }
`