import { useEffect, useState } from 'react'
import About from './components/About'
import CartIcon from './components/CartIcon'
import Journey from './components/Journey'
import Loader from './components/Loader'
import ProductView from './components/ProductView'

// Three views from the address: "" is the hero, "#order" the breads, "#about" the about page.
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
  const [cart, setCart] = useState(0)
  const [selected, setSelected] = useState(null) // which product view is open
  const addToCart = () => setCart((n) => n + 1)

  return (
    <>
      <Loader />
      <nav className="bar">
        <a className="logo" href="#">Nibbles</a>
        <div className="bar-end">
          <a href="#about" aria-current={view === 'about' ? 'page' : undefined}>About</a>
          <span className="cart" role="status">
            <CartIcon />
            {cart > 0 && <span className="count" aria-hidden="true">{cart}</span>}
            <span className="sr-only">{cart} in cart</span>
          </span>
        </div>
      </nav>
      <main>
        {view === 'about' ? <About /> : <Journey ordering={view === 'order'} onOpen={setSelected} onAdd={addToCart} />}
      </main>
      <ProductView selected={selected} cart={cart} onAdd={addToCart} onClose={() => setSelected(null)} />
    </>
  )
}
