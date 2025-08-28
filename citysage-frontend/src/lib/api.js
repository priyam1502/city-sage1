export async function fetchJson(path) {
  const res = await fetch(path)
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

export function getTraffic() {
  return fetchJson('/api/traffic')
}

export function getAir() {
  return fetchJson('/api/air')
}

export function getEnergy() {
  return fetchJson('/api/energy')
}

export function getWater() {
  return fetchJson('/api/water')
}

export function getSafety() {
  return fetchJson('/api/safety')
}

