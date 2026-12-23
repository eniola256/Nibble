import { useEffect, useState } from 'react'
import { art } from '../art'

// Bites are punched out of the loaf one after another.
const bites = [[88, 30], [96, 52], [72, 22], [84, 70], [62, 45], [70, 80], [46, 24], [48, 70], [28, 40], [24, 68]]

function shouldShow() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (new URLSearchParams(window.location.search).has('loader')) return true // replay for recording
  try {
    return !localStorage.getItem('nibbles-seen')
  } catch {
    return true
  }
}

export default function Loader() {
  const [show, setShow] = useState(shouldShow)

  useEffect(() => {
    if (!show) return
    const timer = setTimeout(() => {
      setShow(false)
      try {
        localStorage.setItem('nibbles-seen', '1')
      } catch {
        // Private mode: the loader simply plays again next visit.
      }
    }, 1800)
    return () => clearTimeout(timer)
  }, [show])

  if (!show) return null

  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-loaf">
        <img src={art.loaf} alt="" />
        {bites.map(([x, y], i) => (
          <span key={i} className="bite" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${0.25 + i * 0.12}s` }} />
        ))}
      </div>
    </div>
  )
}
