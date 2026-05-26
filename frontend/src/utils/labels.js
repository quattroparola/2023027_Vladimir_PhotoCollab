export function roleLabel(value) {
  const normalizedValue = typeof value === 'string' ? value.toLowerCase() : value
  if (normalizedValue === 'photographer') return 'Photographer'
  if (normalizedValue === 'model') return 'Model'
  if (normalizedValue === 'both') return 'Both'
  return value || 'Not listed'
}

export function roleValue(value, fallback = 'photographer') {
  const normalizedValue = typeof value === 'string' ? value.toLowerCase() : ''
  if (['photographer', 'model', 'both'].includes(normalizedValue)) {
    return normalizedValue
  }
  return fallback
}
