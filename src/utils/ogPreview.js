/**
 * Fetch Open Graph preview (image + description) for a URL.
 * Uses Microlink API (CORS-enabled). One request per URL; cache by URL.
 */

const CACHE = new Map()
const API = 'https://api.microlink.io'

export async function fetchOgPreview(url) {
  if (!url) return { image: null, description: null }
  const key = url.split('?')[0]
  if (CACHE.has(key)) return CACHE.get(key)

  try {
    const res = await fetch(`${API}?url=${encodeURIComponent(url)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) throw new Error(res.statusText)
    const data = await res.json()
    const d = data?.data ?? data
    const image = d?.image?.url ?? d?.logo?.url ?? null
    const description = d?.description ?? d?.title ?? null
    const result = { image, description }
    CACHE.set(key, result)
    return result
  } catch (_) {
    const fallback = { image: null, description: null }
    CACHE.set(key, fallback)
    return fallback
  }
}
