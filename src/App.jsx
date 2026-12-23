function Hero() {
  return (
    <header className="hero">
      <nav className="nav">
        <span className="brand">Nibbles</span>
        <span className="tag">Unofficial concept</span>
      </nav>

      <div className="hero-content">
        <h1 className="rise">Fresh, soft bread, right to your door</h1>
        {/* Swap public/loaf.svg for your own cut-out photo */}
        <img className="loaf rise" src="/loaf.svg" alt="A golden loaf of bread" />
        <p className="rise">Soft on your tongue, gently sweet and full of flavour.</p>
        <a className="button rise" href="#products">Order bread</a>
        <small className="rise">Check delivery in your area</small>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <section id="products" className="placeholder">
          <h2>Pick your Nibbles</h2>
          <p>Products come next.</p>
        </section>
      </main>
    </>
  )
}
