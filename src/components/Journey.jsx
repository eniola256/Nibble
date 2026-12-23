import { useEffect, useRef, useState } from 'react'
import { art } from '../art'

const steps = [
  { title: 'Mixed', line: 'Flour, eggs, butter and a little sugar.' },
  { title: 'Risen', line: 'Given time to grow soft.' },
  { title: 'Baked', line: 'Golden on top, soft inside.' },
]

// x/y: resting place in % of the stage. dx/dy: direction it flies in from.
const pieces = [
  { src: art.wheat, x: 12, y: 30, size: 22, dx: -1, dy: -0.6, turn: -28 },
  { src: art.egg, x: 82, y: 27, size: 22, dx: 1, dy: -0.8, turn: 14 },
  { src: art.butter, x: 16, y: 70, size: 25, dx: -1, dy: 0.7, turn: -10 },
  { src: art.sugar, x: 83, y: 68, size: 20, dx: 1, dy: 0.8, turn: 12 },
  { src: art.flour, x: 56, y: 33, size: 36, dx: 0.3, dy: -1, turn: 0 },
  { src: art.wheat, x: 92, y: 48, size: 13, dx: 1, dy: 0, turn: 40, far: true },
  { src: art.egg, x: 7, y: 51, size: 11, dx: -1, dy: 0.1, turn: -30, far: true },
]

const clamp = (n) => Math.min(1, Math.max(0, n))
const ease = (n) => n * n * (3 - 2 * n)

export default function Journey({ cart, onOpen }) {
  const section = useRef(null)
  const [step, setStep] = useState(-1) // -1 is the hero

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = section.current
      const distance = el.offsetHeight - el.firstElementChild.offsetHeight
      const p = distance > 0 ? clamp(-el.getBoundingClientRect().top / distance) : 0
      el.style.setProperty('--hero', ease(clamp(p / 0.2))) // loaf leaves the hero
      el.style.setProperty('--in', ease(clamp((p - 0.1) / 0.22))) // ingredients arrive
      el.style.setProperty('--rise', ease(clamp((p - 0.42) / 0.22))) // loaf grows
      el.style.setProperty('--bake', ease(clamp((p - 0.72) / 0.18))) // ingredients leave
      setStep(p < 0.14 ? -1 : p < 0.45 ? 0 : p < 0.74 ? 1 : 2)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className={`journey${step >= 0 ? ' in-story' : ''}`} ref={section}>
      <div className="stage">
        <nav className="bar">
          <span>Unofficial concept</span>
          <span aria-live="polite">Cart {cart}</span>
        </nav>

        <p className="wordmark" aria-hidden="true">Nibbles</p>

        <div className="hero-copy">
          <h1>Fresh, soft bread, right to your door</h1>
          <p>Soft on your tongue, gently sweet and full of flavour.</p>
        </div>

        <div className="pieces" aria-hidden="true">
          {pieces.map((p, i) => (
            <img
              key={i}
              src={p.src}
              alt=""
              className={p.far ? 'piece far' : 'piece'}
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.size}cqw`, '--dx': p.dx, '--dy': p.dy, '--turn': `${p.turn}deg` }}
            />
          ))}
        </div>

        <button className="loaf" onClick={onOpen} aria-label="View the Nibbles Loaf">
          <img src={art.loaf} alt="" />
        </button>

        {steps.map((s, i) => (
          <div key={s.title} className={`step${step === i ? ' on' : ''}`}>
            <h2>{s.title}</h2>
            <p>{s.line}</p>
          </div>
        ))}

        <p className={`hint${step === 2 ? ' on' : ''}`}>Tap the loaf</p>
        <button className="button order" onClick={onOpen}>Order bread</button>
      </div>
    </section>
  )
}
