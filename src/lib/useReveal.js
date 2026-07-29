import { useEffect } from 'react'

// Elements fade/slide in shortly after mount rather than on scroll intersection,
// so below-the-fold content is never left invisible for slow scrollers or
// screenshot/crawler tooling.
export function useReveal() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'))
    }, 60)
    return () => window.clearTimeout(timer)
  }, [])
}
