const BASE_URL = import.meta.env.VITE_API_URL || ''

export async function fetchRoast(username) {
  const res = await fetch(`${BASE_URL}/api/roast/${username}`)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw { status: res.status, message: err.detail || 'Unknown error' }
  }
  return res.json()
}

export async function checkHealth() {
  const res = await fetch(`${BASE_URL}/api/health`)
  return res.json()
}
