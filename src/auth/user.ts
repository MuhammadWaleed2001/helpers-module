export interface UserModel {
  id: number
  firstName?: string
  lastName?: string
  username: string
  userType: string
}

/**
 * Gets current user from Redux store
 */
export const currentUser = (): UserModel => {
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return {} as UserModel
  
  return reduxStore.getState().userReducer.user
}

/**
 * Gets user type name
 */
export const getUserTypeName = (type: any): string => {
  const userTypes: Record<string, string> = {
    'ADMIN': 'Admin',
    'TEACHER': 'Teacher',
    'STAFF': 'Staff',
    'STUDENT': 'Student',
    'PARENT': 'Parent'
  }
  
  return userTypes[type] || 'Unknown'
}

/**
 * Gets user type string
 */
export const getUserTypeString = (type: number): string => {
  const userTypes: Record<number, string> = {
    1: 'ADMIN',
    2: 'TEACHER',
    3: 'STAFF',
    4: 'STUDENT',
    5: 'PARENT'
  }
  
  return userTypes[type] || 'UNKNOWN'
}

/**
 * Gets user type badge color
 */
export const getUserTypeBadgeColor = (type: string): string => {
  const colors: Record<string, string> = {
    'ADMIN': 'badge-primary',
    'TEACHER': 'badge-success',
    'STAFF': 'badge-info',
    'STUDENT': 'badge-warning',
    'PARENT': 'badge-secondary'
  }
  
  return colors[type] || 'badge-light'
}

/**
 * Gets user type numeric badge color
 */
export const getUserTypeNumericBadgeColor = (type: number): string => {
  const colors: Record<number, string> = {
    1: 'badge-primary',
    2: 'badge-success',
    3: 'badge-info',
    4: 'badge-warning',
    5: 'badge-secondary'
  }
  
  return colors[type] || 'badge-light'
}

/**
 * Gets user profile link
 */
export const getUserProfileLink = (type: number, row: any): string => {
  const userTypes: Record<number, string> = {
    1: 'admin',
    2: 'teacher',
    3: 'staff',
    4: 'student',
    5: 'parent'
  }
  
  const userType = userTypes[type] || 'user'
  return `/${userType}/${row.id}`
}

/**
 * Gets user profile link for marked by
 */
export const getUserProfileLinkForMarkedBy = (type: number, row: any): string => {
  return getUserProfileLink(type, row)
}

/**
 * Gets user profile link for mentor/counsellor
 */
export const getUserProfileLinkForMentorCounseller = (
  type: number,
  row: any,
  mentor: boolean = true
): string => {
  return getUserProfileLink(type, row)
} 