import { useEffect, useState } from 'react'

// A tiny hash router: #/today, #/post/abc, … Works on any static host.
const read = () => (window.location.hash.replace(/^#\/?/, '') || 'today').split('/').filter(Boolean)

export function useRoute() {
  const [parts, setParts] = useState(read)
  useEffect(() => {
    const on = () => setParts(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return parts
}

export const go = (path: string) => {
  window.location.hash = '#/' + path.replace(/^\//, '')
}

export const back = (fallback = 'today') => {
  if (window.history.length > 1) window.history.back()
  else go(fallback)
}
