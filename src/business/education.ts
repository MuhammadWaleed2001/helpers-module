export interface Option {
  label: string
  value: string | number
}

/**
 * Gets classes list
 */
export const getClassesList = (level_name?: boolean): Option[] => {
  // This would need to fetch from Redux store or API
  // For now, returning placeholder data
  return [
    {label: 'Class 1', value: '1'},
    {label: 'Class 2', value: '2'},
    {label: 'Class 3', value: '3'}
  ]
}

/**
 * Gets subjects list
 */
export const getSubjectsList = (): Option[] => {
  // This would need to fetch from Redux store or API
  return [
    {label: 'Mathematics', value: '1'},
    {label: 'Science', value: '2'},
    {label: 'English', value: '3'}
  ]
}

/**
 * Gets active classes
 */
export const getActiveClasses = (classes: any[]): Option[] => {
  return classes
    .filter(cls => cls.status === 1) // Assuming 1 is active
    .map(cls => ({
      label: cls.name,
      value: cls.id
    }))
}

/**
 * Gets grades list
 */
export const getGradesList = (grades: any[]): Option[] => {
  return grades.map(grade => ({
    label: grade.name,
    value: grade.id
  }))
}

/**
 * Gets subject classes list
 */
export const getSubjectClassesList = (gradeId: string | null = null): Option[] => {
  // This would filter based on gradeId
  return getClassesList()
}

/**
 * Gets branch subject classes list
 */
export const getBranchSubjectClassesList = (branchId: string | null = null): Option[] => {
  // This would filter based on branchId
  return getClassesList()
}

/**
 * Gets allowed grades list
 */
export const getAllowedGradesList = (): Option[] => {
  // This would filter based on permissions
  return [
    {label: 'Grade 1', value: '1'},
    {label: 'Grade 2', value: '2'},
    {label: 'Grade 3', value: '3'}
  ]
}

/**
 * Gets student list grades
 */
export const getStudentListGrades = (): Option[] => {
  return [
    {label: 'All Grades', value: ''},
    {label: 'Grade 1', value: '1'},
    {label: 'Grade 2', value: '2'},
    {label: 'Grade 3', value: '3'}
  ]
}

/**
 * Gets class status string
 */
export const getClassStatusString = (status: number): string => {
  const statusMap: Record<number, string> = {
    0: 'INACTIVE',
    1: 'ACTIVE',
    2: 'SUSPENDED'
  }
  
  return statusMap[status] || 'UNKNOWN'
}

/**
 * Gets subject status string
 */
export const getSubjectStatusString = (status: number): string => {
  const statusMap: Record<number, string> = {
    0: 'INACTIVE',
    1: 'ACTIVE'
  }
  
  return statusMap[status] || 'UNKNOWN'
}

/**
 * Gets class subject status string
 */
export const getClassSubejctStatusString = (status: number): string => {
  const statusMap: Record<number, string> = {
    0: 'INACTIVE',
    1: 'ACTIVE'
  }
  
  return statusMap[status] || 'UNKNOWN'
}

/**
 * Gets grade status string
 */
export const getGradeStatusString = (status: number): string => {
  const statusMap: Record<number, string> = {
    0: 'INACTIVE',
    1: 'ACTIVE'
  }
  
  return statusMap[status] || 'UNKNOWN'
}

/**
 * Gets class status badge class
 */
export const getClassStatusBadgeClass = (status: number): string => {
  const classMap: Record<number, string> = {
    0: 'badge-danger',
    1: 'badge-success',
    2: 'badge-warning'
  }
  
  return classMap[status] || 'badge-light'
}

/**
 * Gets branch name by ID
 */
export const getBranchNameById = (_branchId: string | number | undefined = 1): string => {
  // This would fetch from Redux store or API
  return 'Main Branch'
}

/**
 * Gets level names by IDs
 */
export const getLevelNamesByIds = (levelIds: string | undefined): string[] => {
  if (!levelIds) return []
  
  return levelIds.split(',').map(id => `Level ${id}`)
}

/**
 * Gets module names by IDs
 */
export const getModuleNamesByIds = (moduleIds: string | undefined): string[] => {
  if (!moduleIds) return []
  
  return moduleIds.split(',').map(id => `Module ${id}`)
}

/**
 * Checks if classwise instance
 */
export const isClasswiseInstance = (): boolean => {
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return false
  
  const {features} = reduxStore.getState().userReducer
  return features?.includes('CLASSWISE_INSTANCE') || false
}

/**
 * Checks if subjectwise instance
 */
export const isSubjectwiseInstance = (): boolean => {
  const reduxStore = (window as any).__REDUX_STORE__
  if (!reduxStore) return false
  
  const {features} = reduxStore.getState().userReducer
  return features?.includes('SUBJECTWISE_INSTANCE') || false
} 