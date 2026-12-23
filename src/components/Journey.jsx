import { useEffect, useRef, useState } from 'react'
import { art } from '../art'

const steps = [
  { title: 'Mixed', line: 'Flour, eggs, butter and a little sugar.' },
  { title: 'Chocolate', line: 'Cocoa in the dough, chocolate chunks inside.', flavour: 'choc', still: art.chocLoaf },
  { title: 'Banana', line: 'Ripe bananas in a soft, sweet crumb.', flavour: 'banana', still: art.bananaLoaf },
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

const chocPieces = [
  { src: art.cocoaPod, x: 13, y: 30, size: 23, dx: -1, dy: -0.6, turn: -24 },
  { src: art.chocBar, x: 84, y: 29, size: 19, dx: 1, dy: -0.8, turn: 18 },
  { src: art.chunks, x: 17, y: 70, size: 25, dx: -1, dy: 0.7, turn: -8 },
  { src: art.cocoa, x: 82, y: 69, size: 27, dx: 1, dy: 0.8, turn: 0 },
  { src: art.beans, x: 56, y: 31, size: 24, dx: 0.3, dy: -1, turn: 10 },
  { src: art.chunks, x: 92, y: 49, size: 13, dx: 1, dy: 0, turn: 50, far: true },
  { src: art.beans, x: 7, y: 51, size: 12, dx: -1, dy: 0.1, turn: -40, far: true },
]

const bananaPieces = [
  { src: art.bananas, x: 14, y: 30, size: 27, dx: -1, dy: -0.6, turn: -12 },
  { src: art.egg, x: 83, y: 28, size: 21, dx: 1, dy: -0.8, turn: -16 },
  { src: art.butter, x: 17, y: 70, size: 24, dx: -1, dy: 0.7, turn: 8 },
  { src: art.cinnamon, x: 82, y: 69, size: 26, dx: 1, dy: 0.8, turn: 6 },
  { src: art.bananaSlices, x: 56, y: 31, size: 24, dx: 0.3, dy: -1, turn: 0 },
  { src: art.banana, x: 92, y: 49, size: 15, dx: 1, dy: 0, turn: 60, far: true },
  { src: art.bananaSlices, x: 7, y: 51, size: 13, dx: -1, dy: 0.1, turn: -40, far: true },
]

const names = { classic: 'Nibbles Loaf', choc: 'Chocolate Loaf', banana: 'Banana Bread' }

const allPieces = [
  ...pieces.map((p) => ({ ...p, set: 'classic' })),
  ...chocPieces.map((p) => ({ ...p, set: 'choc' })),
  ...bananaPieces.map((p) => ({ ...p, set: 'banana' })),
]

const clamp = (n) => Math.min(1, Math.max(0, n))
const ease = (n) => n * n * (3 - 2 * n)

export default function Journey({ cart, onOpen }) {
  const section = useRef(null)
  const [step, setStep] = useState(-1) // -1 is the hero
  const flavour = steps[step]?.flavour ?? 'classic'

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = section.current
      const distance = el.offsetHeight - el.firstElementChild.offsetHeight
      const p = distance > 0 ? clamp(-el.getBoundingClientRect().top / distance) : 0
      el.style.setProperty('--hero', ease(clamp(p / 0.2))) // loaf leaves the hero
      el.style.setProperty('--in', ease(clamp((p - 0.1) / 0.22))) // ingredients arrive
      el.style.setProperty('--choc', ease(clamp((p - 0.38) / 0.14))) // swap to chocolate
      el.style.setProperty('--banana', ease(clamp((p - 0.68) / 0.14))) // swap to banana bread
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
        <nav className="bar">
          <span className="logo">Nibbles</span>
          <span aria-live="polite">Cart {cart}</span>
        </nav>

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

        <button
          className="loaf"
          onClick={() => onOpen(flavour)}
          aria-label={`View the ${names[flavour]}`}
        >
          <img className="loaf-classic" src={art.loaf} alt="" />
          <img className="loaf-swap loaf-choc" src={art.chocLoaf} alt="" />
          <img className="loaf-swap loaf-banana" src={art.bananaLoaf} alt="" />
        </button>

        {steps.map((s, i) => (
          <div key={s.title} className={`step${step === i ? ' on' : ''}`}>
            <h2>{s.title}</h2>
            <p>{s.line}</p>
            {s.still && (
              // Only shown with reduced motion, where the loaf does not change on scroll.
              <button className="still" onClick={() => onOpen(s.flavour)} aria-label={`View the ${names[s.flavour]}`}>
                <img src={s.still} alt="" />
              </button>
            )}
          </div>
        ))}

        <p className={`hint${step >= 1 ? ' on' : ''}`}>Tap the loaf</p>
        <button className="button order" onClick={() => onOpen(flavour)}>Order bread</button>
      </div>
    </section>
  )
}
