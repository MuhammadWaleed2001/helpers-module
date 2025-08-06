/**
 * Checks if user has specific permission
 */
export const hasPermission = (permission: string): boolean => {
  // This will need to be implemented based on your Redux store
  // For now, returning a placeholder implementation
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return false
  
  const {permissions} = reduxStore.getState().userReducer
  
  for (let i = 0; i < permissions.length; i++) {
    const perm = permissions[i]
    
    if (
      perm.key === permission ||
      (perm.permissions && perm.permissions.includes(permission)) ||
      (perm.sections && perm.sections.includes(permission))
    ) {
      return true
    }
  }
  
  return false
}

/**
 * Checks if current user is admin
 */
export const isAdmin = (): boolean => {
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return false
  
  const {userType} = reduxStore.getState().userReducer
  return userType === 'ADMIN'
}

/**
 * Checks if current user is teacher
 */
export const isTeacher = (): boolean => {
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return false
  
  const {userType} = reduxStore.getState().userReducer
  return userType === 'TEACHER'
}

/**
 * Checks if current user is staff
 */
export const isStaff = (): boolean => {
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return false
  
  const {userType} = reduxStore.getState().userReducer
  return userType === 'STAFF'
}

/**
 * Checks if current user is student
 */
export const isStudent = (): boolean => {
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return false
  
  const {userType} = reduxStore.getState().userReducer
  return userType === 'STUDENT'
}

/**
 * Checks if current user is parent
 */
export const isParent = (): boolean => {
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return false
  
  const {userType} = reduxStore.getState().userReducer
  return userType === 'PARENT'
} 