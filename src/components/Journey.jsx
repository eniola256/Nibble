import { useEffect, useRef, useState } from 'react'
import { art } from '../art'
import { naira, products } from '../content'

// x/y: resting place in % of the stage. dx/dy: direction it flies in from.
const places = [
  { x: 13, y: 30, size: 22, dx: -1, dy: -0.6, turn: -24 },
  { x: 80, y: 28, size: 21, dx: 1, dy: -0.8, turn: 16 },
  { x: 17, y: 68, size: 23, dx: -1, dy: 0.7, turn: -8 },
  { x: 78, y: 68, size: 21, dx: 1, dy: 0.8, turn: 10 },
  { x: 54, y: 31, size: 28, dx: 0.3, dy: -1, turn: 0 },
]

// The bakery's site gives no recipes, so the flying ingredients are illustrative.
const slides = [
  { id: 'loaf', ingredients: [art.wheat, art.egg, art.butter, art.sugar, art.flour] },
  { id: 'jumbo', ingredients: [art.butter, art.wheat, art.sugar, art.egg, art.flour] },
  { id: 'buns', ingredients: [art.egg, art.sugar, art.wheat, art.butter, art.flour] },
  { id: 'mini', ingredients: [art.sugar, art.butter, art.egg, art.wheat, art.flour] },
]

const clamp = (n) => Math.min(1, Math.max(0, n))
const ease = (n) => n * n * (3 - 2 * n)
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Journey({ ordering, onOpen, onAdd }) {
  const section = useRef(null)
  const shown = useRef(0) // the position being drawn, which trails the scroll position
  const [step, setStep] = useState(0) // 0 is the hero, 1 to 4 are the breads
  const [added, setAdded] = useState(null)
  const current = slides[Math.max(step, 1) - 1].id

  // Scroll distance between two slides.
  const stride = () => (section.current.offsetHeight - section.current.firstElementChild.offsetHeight) / slides.length

  const goTo = (n) => {
    const behavior = reduced() ? 'auto' : 'smooth'
    const top = section.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + n * stride(), behavior })
  }

  // "Order bread" lengthens the page, then glides from the hero to the first bread.
  useEffect(() => {
    if (ordering && !reduced()) goTo(1)
    else window.scrollTo({ top: 0, behavior: 'instant' })
    // goTo only reads refs and constants, so it is safe to leave out.
  }, [ordering])

  useEffect(() => {
    const el = section.current
    let frame = 0
    let last = 0
    let target = 0 // counts slides: 0 is the hero, 1 the first bread, and so on
    let left = false // true once the visitor has moved past the hero

    const draw = (t) => {
      el.style.setProperty('--hero', ease(clamp(t)))
      slides.forEach((_, i) => {
        // How far this bread is from the centre: negative is still to come, positive has gone.
        // The first loaf is also the hero loaf, so it stays put on the way down.
        const d = Math.min(1, Math.max(-1, i === 0 && t < 1 ? 0 : t - (i + 1)))
        el.style.setProperty(`--d${i}`, d)
        el.style.setProperty(`--o${i}`, ease(clamp(1 - Math.abs(d) * 1.25)))
        el.style.setProperty(`--s${i}`, ease(clamp(1 - (Math.abs(t - (i + 1)) - 0.1) * 1.4)))
      })
    }

    // Each frame closes part of the gap, so wheel steps and quick flicks arrive as a glide.
    const tick = (now) => {
      const dt = last ? Math.min(now - last, 50) : 16
      last = now
      const gap = target - shown.current
      const settled = reduced() || Math.abs(gap) < 0.001
      shown.current = settled ? target : shown.current + gap * (1 - Math.exp(-dt / 120))
      draw(shown.current)
      frame = settled ? 0 : requestAnimationFrame(tick)
      if (settled) last = 0
    }

    const onScroll = () => {
      const distance = stride()
      target = distance > 0 ? Math.min(slides.length, Math.max(0, -el.getBoundingClientRect().top / distance)) : 0
      setStep(Math.round(target))
      // Scrolling or pressing Back all the way to the hero returns to the homepage.
      if (target > 0.5) left = true
      else if (left && target === 0 && window.location.hash === '#order') window.location.hash = ''
      frame ||= requestAnimationFrame(tick)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ordering])

  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(null), 3000)
    return () => clearTimeout(timer)
  }, [added])

  const add = (id) => {
    onAdd(id)
    setAdded({ id }) // a new object restarts the message timer
  }

  return (
    <section className={`journey${ordering ? ' ordering' : ''}`} ref={section}>
      <div className="stage">
        <p className="wordmark" aria-hidden="true">Nibbles</p>

        <div className="hero-copy">
          <h1>Fresh, soft bread, right to your door</h1>
          <p>Soft on your tongue, gently sweet and full of flavour.</p>
        </div>

        <div className="pieces" aria-hidden="true">
          {slides.map((slide, i) =>
            slide.ingredients.map((src, j) => {
              const p = places[j]
              return (
                <img
                  key={`${slide.id}-${j}`}
                  src={src}
                  alt=""
                  className="piece"
                  style={{ '--show': `var(--s${i})`, '--x': p.x, '--size': p.size, top: `${p.y}%`, '--dx': p.dx, '--dy': p.dy, '--turn': `${p.turn}deg` }}
                />
              )
            }),
          )}
        </div>

        <button className="loaf" onClick={() => onOpen(current)} aria-label={`View ${products[current].name}`}>
          {slides.map((slide, i) => (
            <img
              key={slide.id}
              className={`${i ? 'loaf-swap' : 'loaf-one'}${products[slide.id].small ? ' small' : ''}`}
              style={{ '--d': `var(--d${i})`, '--o': `var(--o${i})` }}
              src={products[slide.id].image}
              alt=""
            />
          ))}
        </button>

        {slides.map(({ id }, i) => (
          <div key={id} className={`step${step === i + 1 ? ' on' : ''}`} inert={step !== i + 1 && !reduced()}>
            <h2>{products[id].name}</h2>
            {/* Shown with reduced motion only, where the breads are a plain list. */}
            <img className="still" src={products[id].image} alt="" />
            <p className="price">
              {naira(products[id].price)}
            </p>
            <button className="button still" onClick={() => add(id)}>Add to cart</button>
          </div>
        ))}

        <nav className={`dots${step ? ' on' : ''}`} aria-label="Choose a bread">
          {slides.map(({ id }, i) => (
            <button key={id} onClick={() => goTo(i + 1)} aria-label={products[id].name} aria-current={step === i + 1 || undefined} />
          ))}
        </nav>

        <p className="added" role="status">{added && step && added.id === current && (
            <>
              {products[added.id].name} added. <a href="#cart">View cart</a>
            </>
          )}</p>

        <button className={`button turn back${step ? ' on' : ''}`} onClick={() => goTo(step - 1)}>Back</button>
        <button className="button order" onClick={() => (step ? add(current) : (window.location.hash = 'order'))}>
          {step ? 'Add to cart' : 'Order bread'}
        </button>
        <button className={`button turn next${step && step < slides.length ? ' on' : ''}`} onClick={() => goTo(step + 1)}>Next</button>
        {ordering && <p className="note">Concept site. Not Nibbles’ official prices.</p>}
      </div>

      {/* Invisible scroll-snap points, one per slide */}
      {ordering && Array.from({ length: slides.length + 1 }, (_, i) => (
        <span key={i} className="snap" style={{ top: `${i * 90}svh` }} />
      ))}
    </section>
  )
}
