import { useEffect, useRef, useState } from 'react'
import { art } from '../art'
import { products } from '../content'

// The bakery's site gives no recipes, so the flying ingredients are illustrative.
const steps = [
  { title: 'Loaf', line: 'Freshly baked Nibbles bread.', product: 'loaf' },
  { title: 'Tea Buns', line: 'Nibbles in bun size.', product: 'buns' },
  { title: 'Suncrust', line: 'Comes in Jumbo and Mini.', product: 'jumbo' },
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

// The same ingredients, rearranged for each bread so they swap on scroll.
const places = [
  { x: 13, y: 30, size: 22, dx: -1, dy: -0.6, turn: -24 },
  { x: 83, y: 28, size: 21, dx: 1, dy: -0.8, turn: 16 },
  { x: 17, y: 70, size: 24, dx: -1, dy: 0.7, turn: -8 },
  { x: 82, y: 69, size: 22, dx: 1, dy: 0.8, turn: 10 },
  { x: 56, y: 31, size: 30, dx: 0.3, dy: -1, turn: 0 },
]
const arrange = (sources) => sources.map((src, i) => ({ ...places[i], src }))

const allPieces = [
  ...pieces.map((p) => ({ ...p, set: 'one' })),
  ...arrange([art.egg, art.sugar, art.wheat, art.butter, art.flour]).map((p) => ({ ...p, set: 'two' })),
  ...arrange([art.butter, art.wheat, art.sugar, art.egg, art.flour]).map((p) => ({ ...p, set: 'three' })),
]

const clamp = (n) => Math.min(1, Math.max(0, n))
const ease = (n) => n * n * (3 - 2 * n)

export default function Journey({ onOpen }) {
  const section = useRef(null)
  const [step, setStep] = useState(-1) // -1 is the hero
  const current = steps[step]?.product ?? 'loaf'

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = section.current
      const distance = el.offsetHeight - el.firstElementChild.offsetHeight
      const p = distance > 0 ? clamp(-el.getBoundingClientRect().top / distance) : 0
      el.style.setProperty('--hero', ease(clamp(p / 0.2))) // loaf leaves the hero
      el.style.setProperty('--in', ease(clamp((p - 0.1) / 0.22))) // ingredients arrive
      el.style.setProperty('--two', ease(clamp((p - 0.38) / 0.14))) // swap to tea buns
      el.style.setProperty('--three', ease(clamp((p - 0.68) / 0.14))) // swap to Suncrust
      setStep(p < 0.14 ? -1 : p < 0.43 ? 0 : p < 0.74 ? 1 : 2)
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
        <p className="wordmark" aria-hidden="true">Nibbles</p>

        <div className="hero-copy">
          <h1>Fresh, soft bread, right to your door</h1>
          <p>Soft on your tongue, gently sweet and full of flavour.</p>
        </div>

        <div className="pieces" aria-hidden="true">
          {allPieces.map((p, i) => (
            <img
              key={i}
              src={p.src}
              alt=""
              className={`piece ${p.set}${p.far ? ' far' : ''}`}
              style={{ '--x': p.x, '--size': p.size, top: `${p.y}%`, '--dx': p.dx, '--dy': p.dy, '--turn': `${p.turn}deg` }}
            />
          ))}
        </div>

        <button className="loaf" onClick={() => onOpen(current)} aria-label={`View ${products[current].name}`}>
          <img className="loaf-one" src={art.loaf} alt="" />
          <img className="loaf-swap loaf-two" src={art.teaBuns} alt="" />
          <img className="loaf-swap loaf-three" src={art.suncrust} alt="" />
        </button>

        {steps.map((s, i) => (
          <div key={s.title} className={`step${step === i ? ' on' : ''}`}>
            <h2>{s.title}</h2>
            <p>{s.line}</p>
            {i > 0 && (
              // Only shown with reduced motion, where the loaf does not change on scroll.
              <button className="still" onClick={() => onOpen(s.product)} aria-label={`View ${products[s.product].name}`}>
                <img src={products[s.product].image} alt="" />
              </button>
            )}
          </div>
        ))}

        <p className={`hint${step >= 1 ? ' on' : ''}`}>Tap the loaf</p>
        <button className="button order" onClick={() => onOpen(current)}>Order bread</button>
      </div>
    </section>
  )
}
