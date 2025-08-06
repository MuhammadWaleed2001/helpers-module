import axios from 'axios'

export interface DownloadFileProps {
  path: string
  fileName?: string
  method?: 'GET' | 'POST'
  body?: any
  onSuccess?: (res: any) => void
  onFailure?: (err: any) => void
}

/**
 * Downloads a file from the server
 */
export const downloadFile = ({
  path,
  fileName,
  method = 'GET',
  body,
  onSuccess,
  onFailure,
}: DownloadFileProps): void => {
  const axiosConfig: any = {
    method: method,
    url: path,
    headers: {
      'Content-Type': 'application/json',
    },
    responseType: 'blob',
  }

  if (method === 'POST') {
    axiosConfig.data = body
  }

  axios(axiosConfig)
    .then((response) => {
      const contentDisposition = response.headers['content-disposition']
      const responseFileName = contentDisposition
        ?.split(';')[1]
        .split('=')[1]
        .trim()
        .replaceAll('"', '')

      const blob = new Blob([response.data], {type: response.headers['content-type']})
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = fileName || responseFileName
      document.body.appendChild(a)
      a.click()
      a.remove()

      if (typeof onSuccess === 'function') {
        onSuccess(response)
      }
    })
    .catch((err) => {
      if (typeof onFailure === 'function') {
        onFailure(err)
      }
    })
}

/**
 * Downloads file from URL
 */
export const downloadFileFromUrl = ({path, fileName, onSuccess, onFailure}: DownloadFileProps): void => {
  const a = document.createElement('a')
  a.href = path
  a.download = fileName || 'download'
  document.body.appendChild(a)
  a.click()
  a.remove()

  if (typeof onSuccess === 'function') {
    onSuccess({})
  }
}

/**
 * Creates and downloads a file with custom content
 */
export const CustomDownloadFile = (
  content: string,
  filename: string,
  mimeType: string = 'text/plain'
): void => {
  const blob = new Blob([content], {type: mimeType})
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.URL.revokeObjectURL(url)
}

/**
 * Masks email address for privacy
 */
export const maskEmail = (email: string): string => {
  if (!email) return ''
  
  const [localPart, domain] = email.split('@')
  if (!domain) return email
  
  const maskedLocal = localPart.length > 2 
    ? localPart.charAt(0) + '*'.repeat(localPart.length - 2) + localPart.charAt(localPart.length - 1)
    : localPart
  
  return `${maskedLocal}@${domain}`
} 