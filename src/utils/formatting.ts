import moment from 'moment'

/**
 * Formats date to DD MMM YYYY format
 */
export const formatDate = (date: Date, format = 'YYYY-MM-DD'): string =>
  date ? moment(date, format).format('DD MMM YYYY') : ''

/**
 * Formats time to hh:mm a format
 */
export const formatTime = (date: Date): string => 
  date ? moment(date).format('hh:mm a') : ''

/**
 * Converts string to title case
 */
export const toTitleCase = (str: string): string =>
  str
    ?.split('_')
    .join(' ')
    .replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase())

/**
 * Converts string to Pascal case
 */
export const toPascalCase = (str: string): string => {
  return str
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('')
}

/**
 * Sanitizes HTML content
 */
export const sanitizeHTML = (str: string, maxLength: number): string => {
  if (!str) return ''
  
  // Remove HTML tags
  const cleanText = str.replace(/<[^>]*>/g, '')
  
  // Truncate if needed
  if (cleanText.length > maxLength) {
    return cleanText.substring(0, maxLength) + '...'
  }
  
  return cleanText
}

/**
 * Converts 24-hour format to 12-hour format
 */
export const convertTo12HourFormat = (time24: any): string => {
  if (!time24) return ''
  
  const [hours, minutes] = time24.split(':')
  const hour = parseInt(hours, 10)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const hour12 = hour % 12 || 12
  
  return `${hour12}:${minutes} ${ampm}`
}

/**
 * Formats time from date object
 */
export const formattedTime = (date: any): string => {
  if (!date) return ''
  return moment(date).format('hh:mm a')
}

/**
 * Custom date formatting
 */
export const customFormatDate = (date: any): string => {
  if (!date) return ''
  return moment(date).format('DD MMM YYYY')
} 