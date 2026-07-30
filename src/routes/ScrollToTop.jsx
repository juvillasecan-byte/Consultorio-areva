import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    // Mejor para rendimiento y UX que depender del hash/anclas
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return null
}

