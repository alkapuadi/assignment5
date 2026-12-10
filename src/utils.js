const FALLBACK = 'Not available'

// Removes HTML tags from TVmaze summaries
export function stripHtml(html) {
  if (!html) return FALLBACK
  const text = html.replace(/<[^>]*>/g, '').trim()
  return text || FALLBACK
}

export function shorten(text, max = 200) {
  if (text.length <= max) return text
  return text.slice(0, max).trim() + '...'
}

export function orFallback(value) {
  if (value === null || value === undefined || value === '') return FALLBACK
  return value
}

export function formatDate(dateStr) {
  if (!dateStr) return FALLBACK
  const date = new Date(dateStr + 'T00:00:00')
  if (isNaN(date)) return FALLBACK
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
}

// TVmaze "updated" is a unix timestamp in seconds
export function formatTimestamp(seconds) {
  if (!seconds) return FALLBACK
  return new Date(seconds * 1000).toLocaleString()
}

export function formatGenres(genres) {
  if (!genres || genres.length === 0) return FALLBACK
  return genres.join(', ')
}

export function formatRating(rating) {
  if (!rating || rating.average == null) return FALLBACK
  return rating.average + ' / 10'
}

// Shared fetch helper: checks res.ok and gives a friendly message for 429
export async function fetchJson(url) {
  const res = await fetch(url)
  if (res.status === 429) {
    throw new Error('Too many requests to TVmaze. Please wait a few seconds and try again.')
  }
  if (res.status === 404) {
    throw new Error('Not found.')
  }
  if (!res.ok) {
    throw new Error('Request failed with status ' + res.status)
  }
  return res.json()
}

// Cache the request promise by show ID so the same cast is only fetched once,
// even if two components ask for it at the same time. Failed requests are
// removed so they can be retried later.
const castCache = new Map()

export function getCast(showId) {
  const key = String(showId)
  if (!castCache.has(key)) {
    const request = fetchJson(`https://api.tvmaze.com/shows/${key}/cast`).catch((err) => {
      castCache.delete(key)
      throw err
    })
    castCache.set(key, request)
  }
  return castCache.get(key)
}
