export function formatDownloads(n) {
  if (n < 1000) return String(n)
  const units = ['K', 'M', 'B']
  let v = n
  let i = -1
  do {
    v = v / 1000
    i++
  } while (v >= 1000 && i < units.length - 1)
  return v.toFixed(1) + units[i]
}
