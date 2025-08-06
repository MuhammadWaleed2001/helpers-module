import { getTenantName } from './domain'

/**
 * Gets tenant logo
 */
export const getTenantLogo = (size: 'big' | 'small'): string => {
  const tenantName = getTenantName()
  const logoKey = size === 'big' ? 'big_logo' : 'small_logo'
  
  // This would need the actual TENANT_CUSTOM_IMAGES constant
  const TENANT_CUSTOM_IMAGES: Record<string, Record<string, string>> = {
    'ilmversity': {
      'big_logo': '/media/logos/ilmversity-big.png',
      'small_logo': '/media/logos/ilmversity-small.png'
    },
    'lyceum': {
      'big_logo': '/media/logos/lyceum-big.png',
      'small_logo': '/media/logos/lyceum-small.png'
    }
  }
  
  const tenantImages = TENANT_CUSTOM_IMAGES[tenantName]
  if (tenantImages && tenantImages[logoKey]) {
    return tenantImages[logoKey]
  }
  
  // Default logo
  return size === 'big' 
    ? '/media/logos/default-big.png'
    : '/media/logos/default-small.png'
}

/**
 * Gets tenant custom image
 */
export const getTenantCustomImage = (
  image: 'background_image' | 'big_logo' | 'small_logo'
): string | undefined => {
  const tenantName = getTenantName()
  
  // This would need the actual TENANT_CUSTOM_IMAGES constant
  const TENANT_CUSTOM_IMAGES: Record<string, Record<string, string>> = {
    'ilmversity': {
      'background_image': '/media/backgrounds/ilmversity-bg.jpg',
      'big_logo': '/media/logos/ilmversity-big.png',
      'small_logo': '/media/logos/ilmversity-small.png'
    }
  }
  
  const tenantImages = TENANT_CUSTOM_IMAGES[tenantName]
  return tenantImages?.[image]
}

/**
 * Changes favicon
 */
export const changeFavicon = (url: string): void => {
  const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement
  if (link) {
    link.href = url
  } else {
    const newLink = document.createElement('link')
    newLink.rel = 'icon'
    newLink.href = url
    document.head.appendChild(newLink)
  }
} 