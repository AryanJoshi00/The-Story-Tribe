/**
 * Extract YouTube video ID from various URL formats.
 * Used for thumbnail URLs and linking.
 */
function getYouTubeVideoId(url) {
  if (!url) return null
  const trimmed = String(url).trim()
  const shortsMatch = trimmed.match(/(?:shorts\/|v=)([a-zA-Z0-9_-]{11})/)
  if (shortsMatch) return shortsMatch[1]
  const genericMatch = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  return genericMatch ? genericMatch[1] : null
}

export function getYouTubeThumbnailUrl(url, quality = 'hqdefault') {
  const id = getYouTubeVideoId(url)
  if (!id) return null
  return `https://img.youtube.com/vi/${id}/${quality}.jpg`
}

export async function fetchYouTubeTitle(url) {
  if (!url) return null
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`,
    )
    if (!res.ok) return null
    const data = await res.json()
    return data?.title || null
  } catch {
    return null
  }
}
