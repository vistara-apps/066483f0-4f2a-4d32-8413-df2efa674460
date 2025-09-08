import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format currency values
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

// Format dates
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

// Format relative time
export function formatRelativeTime(date: string | Date): string {
  const now = new Date()
  const targetDate = new Date(date)
  const diffInSeconds = Math.floor((now.getTime() - targetDate.getTime()) / 1000)

  if (diffInSeconds < 60) {
    return 'Just now'
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60)
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600)
    return `${hours} hour${hours > 1 ? 's' : ''} ago`
  } else {
    const days = Math.floor(diffInSeconds / 86400)
    return `${days} day${days > 1 ? 's' : ''} ago`
  }
}

// Generate unique IDs
export function generateId(prefix: string = ''): string {
  const timestamp = Date.now().toString(36)
  const randomStr = Math.random().toString(36).substring(2, 8)
  return prefix ? `${prefix}-${timestamp}-${randomStr}` : `${timestamp}-${randomStr}`
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Truncate text with ellipsis
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

// Calculate sustainability score color
export function getSustainabilityScoreColor(score: number): string {
  if (score >= 90) return 'text-green-600'
  if (score >= 80) return 'text-green-500'
  if (score >= 70) return 'text-yellow-500'
  if (score >= 60) return 'text-orange-500'
  return 'text-red-500'
}

// Get sustainability score badge
export function getSustainabilityBadge(score: number): { label: string; color: string } {
  if (score >= 90) return { label: 'Excellent', color: 'bg-green-100 text-green-800' }
  if (score >= 80) return { label: 'Very Good', color: 'bg-green-100 text-green-700' }
  if (score >= 70) return { label: 'Good', color: 'bg-yellow-100 text-yellow-800' }
  if (score >= 60) return { label: 'Fair', color: 'bg-orange-100 text-orange-800' }
  return { label: 'Poor', color: 'bg-red-100 text-red-800' }
}

// Debounce function for search inputs
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// Local storage helpers with error handling
export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    if (typeof window === 'undefined') return defaultValue
    
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error)
      return defaultValue
    }
  },

  set: <T>(key: string, value: T): void => {
    if (typeof window === 'undefined') return
    
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error)
    }
  },

  remove: (key: string): void => {
    if (typeof window === 'undefined') return
    
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error)
    }
  },
}

// Error handling utilities
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message
  if (typeof error === 'string') return error
  return 'An unexpected error occurred'
}

// Price range validation
export function validatePriceRange(min: number, max: number): { isValid: boolean; error?: string } {
  if (min < 0) return { isValid: false, error: 'Minimum price cannot be negative' }
  if (max < 0) return { isValid: false, error: 'Maximum price cannot be negative' }
  if (min > max) return { isValid: false, error: 'Minimum price cannot be greater than maximum price' }
  if (max > 10000) return { isValid: false, error: 'Maximum price cannot exceed $10,000' }
  
  return { isValid: true }
}

// Style preferences validation
export function validateStylePreferences(preferences: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!preferences.brands || !Array.isArray(preferences.brands)) {
    errors.push('Brands must be an array')
  }
  
  if (!preferences.fits || !Array.isArray(preferences.fits)) {
    errors.push('Fits must be an array')
  }
  
  if (!preferences.aesthetics || !Array.isArray(preferences.aesthetics)) {
    errors.push('Aesthetics must be an array')
  }
  
  if (!preferences.colors || !Array.isArray(preferences.colors)) {
    errors.push('Colors must be an array')
  }
  
  if (preferences.priceRange) {
    const priceValidation = validatePriceRange(
      preferences.priceRange.min,
      preferences.priceRange.max
    )
    if (!priceValidation.isValid && priceValidation.error) {
      errors.push(priceValidation.error)
    }
  }
  
  return { isValid: errors.length === 0, errors }
}
