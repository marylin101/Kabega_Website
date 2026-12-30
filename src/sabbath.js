// Sunset for Gqeberha (NOAA approximation, accurate to a minute or two).
const LAT = -33.96, LON = 25.6, R = Math.PI / 180, DAY = 864e5
export function sunset(utcMidnight) {
  const y = Date.UTC(new Date(utcMidnight).getUTCFullYear(), 0, 1)
  const g = (2 * Math.PI / 365) * ((utcMidnight - y) / DAY + 0.25)
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g))
  const d = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g)
  const h = Math.acos(Math.cos(90.833 * R) / (Math.cos(LAT * R) * Math.cos(d)) - Math.tan(LAT * R) * Math.tan(d)) / R
  return new Date(utcMidnight + (720 - 4 * (LON - h) - eq) * 6e4)
}
export function nextSabbath(now = new Date()) {
  const local = new Date(now.getTime() + 2 * 36e5) // South Africa is UTC+2
  const today = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate())
  const day = local.getUTCDay()
  let fri = today + (day === 6 ? -1 : 5 - day) * DAY
  if (now > sunset(fri + DAY)) fri += 7 * DAY
  const start = sunset(fri), end = sunset(fri + DAY)
  return { start, end, isNow: now >= start }
}
const tz = { timeZone: 'Africa/Johannesburg' }
export const time = d => d.toLocaleTimeString('en-ZA', { ...tz, hour: '2-digit', minute: '2-digit', hour12: false })
export const date = d => d.toLocaleDateString('en-ZA', { ...tz, weekday: 'long', day: 'numeric', month: 'long' })
