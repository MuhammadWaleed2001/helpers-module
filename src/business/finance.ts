/**
 * Gets invoice status
 */
export const getInvoiceStatus = (status: number): string => {
  const statusMap: Record<number, string> = {
    0: 'PENDING',
    1: 'PAID',
    2: 'OVERDUE',
    3: 'CANCELLED'
  }
  
  return statusMap[status] || 'UNKNOWN'
}

/**
 * Gets invoice type string
 */
export const getInvoiceTypeString = (status: number): string => {
  const typeMap: Record<number, string> = {
    1: 'TUITION_FEE',
    2: 'TRANSPORT_FEE',
    3: 'MISCELLANEOUS'
  }
  
  return typeMap[status] || 'UNKNOWN'
}

/**
 * Gets vendor status string
 */
export const getVendorStatusString = (status: number): string => {
  const statusMap: Record<number, string> = {
    0: 'INACTIVE',
    1: 'ACTIVE',
    2: 'SUSPENDED'
  }
  
  return statusMap[status] || 'UNKNOWN'
}

/**
 * Gets library status string
 */
export const getLibraryStatusString = (status: number): string => {
  const statusMap: Record<number, string> = {
    0: 'AVAILABLE',
    1: 'BORROWED',
    2: 'RESERVED',
    3: 'LOST'
  }
  
  return statusMap[status] || 'UNKNOWN'
} 