export const ATTENDANCE_STATUS = {
  ABSENT: 0,
  PRESENT: 1,
  LATE: 2,
  HALF_DAY: 3,
  LEAVE: 4,
  HOLIDAY: 5,
  WEEKEND: 6,
} as const

export const USER_TYPES = {
  ADMIN: 'ADMIN',
  TEACHER: 'TEACHER',
  STAFF: 'STAFF',
  STUDENT: 'STUDENT',
  PARENT: 'PARENT',
} as const

export const USER_TYPES_NUMERIC = {
  ADMIN: 1,
  TEACHER: 2,
  STAFF: 3,
  STUDENT: 4,
  PARENT: 5,
} as const

export const CLASSES_STATUS = {
  INACTIVE: 0,
  ACTIVE: 1,
  SUSPENDED: 2,
} as const

export const SUBJECTS_STATUS = {
  INACTIVE: 0,
  ACTIVE: 1,
} as const

export const GRADE_STATUS = {
  INACTIVE: 0,
  ACTIVE: 1,
} as const

export const INVOICE_STATUS = {
  PENDING: 0,
  PAID: 1,
  OVERDUE: 2,
  CANCELLED: 3,
} as const

export const INVOICE_TYPE = {
  TUITION_FEE: 1,
  TRANSPORT_FEE: 2,
  MISCELLANEOUS: 3,
} as const

export const LIBRARY_STATUS = {
  AVAILABLE: 0,
  BORROWED: 1,
  RESERVED: 2,
  LOST: 3,
} as const

export const VENDOR_STATUS = {
  INACTIVE: 0,
  ACTIVE: 1,
  SUSPENDED: 2,
} as const

export const DEVICE_TYPES = {
  ANDROID: 1,
  IOS: 2,
  HYBRID: 3,
  WEB: 4,
  ANDROID_NEW: 5,
  IOS_NEW: 6,
  HYBRID_ANDROID: 7,
} as const 