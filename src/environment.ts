/**
 * Gets app environment
 */
export const getAppEnv = (): string => {
  // For standalone module, we'll use a different approach
  if (typeof window !== 'undefined') {
    return (window as any).__APP_ENV__ || 'local'
  }
  return process.env.NODE_ENV || 'local'
}

/**
 * Checks if development environment
 */
export const isDevEnv = (): boolean => {
  return getAppEnv() === 'development'
}

/**
 * Checks if production environment
 */
export const isProdEnv = (): boolean => {
  return getAppEnv() === 'production'
}

/**
 * Checks if AI environment
 */
export const isAIEnvironment = (): boolean => {
  return getAppEnv() === 'ai'
}

/**
 * Checks if LGS environment
 */
export const isLgs = (): boolean => {
  return getAppEnv() === 'lgs'
}

/**
 * Checks if Lyceum environment
 */
export const isLyceum = (): boolean => {
  return getAppEnv() === 'lyceum'
}

/**
 * Checks if Lyceum dev environment
 */
export const isLyceumDevEnv = (): boolean => {
  return getAppEnv() === 'lyceum-dev'
}

/**
 * Checks if Concordia environment
 */
export const isConcordia = (): boolean => {
  return getAppEnv() === 'concordia'
}

/**
 * Checks if LinksEdu environment
 */
export const isLinksEdu = (): boolean => {
  return getAppEnv() === 'linksedu'
} 