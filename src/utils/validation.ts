/**
 * Validates email format
 */
export const emailIsValid = (email: string): boolean => {
  return /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)
}

/**
 * Checks if all fields in an object are filled
 */
export const fieldsFilled = ({...stateObject}: Record<string, any>): boolean => {
  const flag = Object.values(stateObject).every((x) => x !== null && x !== '')
  return flag
}

/**
 * Validates if a feature environment is valid
 */
export const isFeatureEnvironmentValid = (features: any): boolean => {
  if (!features || typeof features !== 'object') {
    return false
  }
  return true
} 