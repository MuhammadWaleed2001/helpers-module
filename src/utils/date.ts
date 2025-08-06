import moment from 'moment'

/**
 * Gets current and previous four years
 */
export const getCurrentAndPreviousFourYears = (): number[] => {
  const currentYear = new Date().getFullYear()
  const years = []
  
  for (let i = 4; i >= 0; i--) {
    years.push(currentYear - i)
  }
  
  return years
}

/**
 * Gets all months as array
 */
export const getAllMonths = (): {label: string, value: number}[] => {
  return [
    {label: 'SUBJECTS.JANUARY', value: 1},
    {label: 'SUBJECTS.FEBRUARY', value: 2},
    {label: 'SUBJECTS.MARCH', value: 3},
    {label: 'SUBJECTS.APRIL', value: 4},
    {label: 'SUBJECTS.MAY', value: 5},
    {label: 'SUBJECTS.JUNE', value: 6},
    {label: 'SUBJECTS.JULY', value: 7},
    {label: 'SUBJECTS.AUGUST', value: 8},
    {label: 'SUBJECTS.SEPTEMBER', value: 9},
    {label: 'SUBJECTS.OCTOBER', value: 10},
    {label: 'SUBJECTS.NOVEMBER', value: 11},
    {label: 'SUBJECTS.DECEMBER', value: 12},
  ]
}

/**
 * Gets months for previous, current and next year
 */
export const getMonthsForPreviousCurrentAndNextYear = (): {label: string, value: string}[] => {
  const currentYear = new Date().getFullYear()
  const months = []
  
  for (let year = currentYear - 1; year <= currentYear + 1; year++) {
    for (let month = 1; month <= 12; month++) {
      months.push({
        label: `${moment().month(month - 1).format('MMM')} ${year}`,
        value: `${year}-${month.toString().padStart(2, '0')}`,
      })
    }
  }
  
  return months
}

/**
 * Gets dates between start and end date
 */
export const getDatesBetween = (startDate: string, endDate: string): string[] => {
  const dates = []
  const current = moment(startDate)
  const end = moment(endDate)
  
  while (current.isSameOrBefore(end)) {
    dates.push(current.format('YYYY-MM-DD'))
    current.add(1, 'days')
  }
  
  return dates
}

/**
 * Calculates age from date of birth
 */
export const calculateAge = (dob: string | Date): number => {
  if (!dob) return 0
  
  const birthDate = moment(dob)
  const today = moment()
  
  return today.diff(birthDate, 'years')
} 