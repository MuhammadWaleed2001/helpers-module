/**
 * Gets attendance status string
 */
export const getAttendanceStatusString = (
  status: number,
  campus_status?: number,
  status_bunk?: number
): string => {
  const statusMap: Record<number, string> = {
    0: 'ABSENT',
    1: 'PRESENT',
    2: 'LATE',
    3: 'HALF_DAY',
    4: 'LEAVE',
    5: 'HOLIDAY',
    6: 'WEEKEND'
  }
  
  return statusMap[status] || 'UNKNOWN'
}

/**
 * Gets attendance status badge color
 */
export const getAttendanceStatusBadgeColor = (status: number): string => {
  const colorMap: Record<number, string> = {
    0: 'badge-danger',
    1: 'badge-success',
    2: 'badge-warning',
    3: 'badge-info',
    4: 'badge-secondary',
    5: 'badge-primary',
    6: 'badge-light'
  }
  
  return colorMap[status] || 'badge-light'
}

/**
 * Gets attendance checkout status badge color
 */
export const getAttendanceCheckoutStatusBadgeColor = (status: number): string => {
  const colorMap: Record<number, string> = {
    0: 'badge-danger',
    1: 'badge-success',
    2: 'badge-warning'
  }
  
  return colorMap[status] || 'badge-light'
}

/**
 * Gets attendance percentage badge color
 */
export const getAttendancePercentageBadgeColor = (percentage: number, cutOffPercentage: number): string => {
  if (percentage >= cutOffPercentage) {
    return 'badge-success'
  } else if (percentage >= cutOffPercentage * 0.8) {
    return 'badge-warning'
  } else {
    return 'badge-danger'
  }
}

/**
 * Gets attendance checkout status string
 */
export const getAttendanceCheckoutStatusString = (status: number): string => {
  const statusMap: Record<number, string> = {
    0: 'NOT_CHECKED_OUT',
    1: 'CHECKED_OUT',
    2: 'LATE_CHECKOUT'
  }
  
  return statusMap[status] || 'UNKNOWN'
}

/**
 * Attendance status label component
 */
export const AttendanceStatusLabel = (): string => {
  return 'ATTENDANCE_STATUS'
} 