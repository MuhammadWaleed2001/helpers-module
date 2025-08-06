/**
 * Generates random integer between min and max
 */
export const getRandomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Gets dirty values between initial and current values
 */
export const getDirtyValues = (initialValues: any, currentValues: any): any => {
  const dirtyValues: any = {}
  
  Object.keys(currentValues).forEach((key) => {
    if (initialValues[key] !== currentValues[key]) {
      dirtyValues[key] = currentValues[key]
    }
  })
  
  return dirtyValues
} 