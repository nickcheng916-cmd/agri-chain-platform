export function isNotEmpty(value) {
  return value !== null && value !== undefined && String(value).trim() !== ''
}

export function isPositiveNumber(value) {
  return typeof value === 'number' && value > 0
}

export function isValidUrl(url) {
  if (!url) return true
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}
