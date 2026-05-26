export function splitLines(value) {
  if (!value) return []
  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
}

export function joinLines(value) {
  if (!Array.isArray(value)) return ''
  return value.join('\n')
}
