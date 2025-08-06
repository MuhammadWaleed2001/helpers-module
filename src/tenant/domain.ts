/**
 * Gets tenant name from custom domain
 */
export const getTenantNameFromCustomDomain = (customDomain: string): string | null => {
  // This would need the actual TENANT_CUSTOM_DOMAINS constant
  // For now, returning a placeholder implementation
  const TENANT_CUSTOM_DOMAINS: Record<string, string[]> = {
    'ilmversity': ['ilmversity.com', 'www.ilmversity.com'],
    'lyceum': ['lyceum.edu.pk', 'www.lyceum.edu.pk']
  }
  
  const url = customDomain.startsWith('www.') ? customDomain.replace('www.', '') : customDomain
  
  for (const key in TENANT_CUSTOM_DOMAINS) {
    if (Object.hasOwnProperty.call(TENANT_CUSTOM_DOMAINS, key)) {
      const customDomains = TENANT_CUSTOM_DOMAINS[key]
      if (customDomains.includes(url)) {
        return key
      }
    }
  }
  
  return null
}

/**
 * Gets current tenant name
 */
export const getTenantName = (): string => {
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return 'ilmversity'
  
  const userInfo = reduxStore.userReducer
  const DEFAULT_TENANT_VALUE = 'ilmversity'
  
  let tenantName = `${userInfo.tenant ? userInfo.tenant : DEFAULT_TENANT_VALUE}`
  
  const hostname = window.location.hostname
  const tenantFromDomain = getTenantNameFromCustomDomain(hostname)
  
  if (tenantFromDomain) {
    tenantName = tenantFromDomain
  }
  
  return tenantName
}

/**
 * Gets tenant domain
 */
export const getTenantDomain = (tenantName?: string): string => {
  const tenant = tenantName || getTenantName()
  return `${tenant}.ilmversity.net`
}

/**
 * Gets tenant custom domain
 */
export const getTenantCustomDomain = (): string => {
  return window.location.hostname
}

/**
 * Gets base URL
 */
export const getBaseUrl = (): string => {
  const apiBaseUrl = 'https://api.ilmversity.net/api/'
  return apiBaseUrl.replace(/\/api\/?$/, '')
}

/**
 * Gets active session
 */
export const getActiveSession = (): any => {
  const sessionKey = 'active_session_postfix'
  const sessionData = localStorage.getItem(sessionKey)
  return sessionData ? JSON.parse(sessionData) : null
}

/**
 * Gets token link
 */
export const getTokenLink = (): string => {
  return `${getBaseUrl()}/auth/token`
} 