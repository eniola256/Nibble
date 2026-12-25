import { useEffect, useState } from 'react'
import About from './components/About'
import CartIcon from './components/CartIcon'
import Checkout from './components/Checkout'
import Journey from './components/Journey'
import Loader from './components/Loader'
import ProductView from './components/ProductView'

// Views from the address: "" is the hero, "#order" the breads, "#cart" the checkout, "#about" the about page.
// Using the hash keeps the browser's back button working without a router.
function useView() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const change = () => {
      setHash(window.location.hash)
      if (window.location.hash !== '#order') window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  return hash.slice(1)
}

export default function App() {
  const view = useView()
  const [cart, setCart] = useState({}) // { productId: quantity }
  const [selected, setSelected] = useState(null) // which product view is open
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0)

  // A quantity of 0 removes the line. 20 per bread is the most one order takes.
  const setQty = (id, qty) =>
    setCart((c) => {
      const next = { ...c, [id]: Math.min(qty, 20) }
      if (qty < 1) delete next[id]
      return next
    })
  const addToCart = (id) => setCart((c) => ({ ...c, [id]: Math.min((c[id] ?? 0) + 1, 20) }))

  return (
    <>
      <Loader />
      <nav className="bar">
        <a className="logo" href="#">Nibbles</a>
        <div className="bar-end">
          <a href="#about" aria-current={view === 'about' ? 'page' : undefined}>About</a>
          <a href="#cart" className="cart" aria-label={`Cart, ${count} items`} aria-current={view === 'cart' ? 'page' : undefined}>
            <CartIcon />
            {count > 0 && <span className="count" aria-hidden="true">{count}</span>}
          </a>
          <span className="sr-only" role="status">{count} in cart</span>
        </div>
      </nav>
      <main>
        {view === 'about' && <About />}
        {view === 'cart' && <Checkout cart={cart} onChange={setQty} onClear={() => setCart({})} />}
        {view !== 'about' && view !== 'cart' && <Journey ordering={view === 'order'} onOpen={setSelected} onAdd={addToCart} />}
      </main>
      <ProductView selected={selected} cart={count} onAdd={addToCart} onClose={() => setSelected(null)} />
    </>
  )
}
