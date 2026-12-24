import { useState } from 'react'
import Footer from './components/Footer'
import Info from './components/Info'
import Journey from './components/Journey'
import Loader from './components/Loader'
import ProductView from './components/ProductView'
import Shop from './components/Shop'

export default function App() {
  const [cart, setCart] = useState(0)
  const [selected, setSelected] = useState(null) // which product view is open
  const addToCart = () => setCart((n) => n + 1)

  return (
    <>
      <Loader />
      <nav className="bar">
        <a className="logo" href="#top">Nibbles</a>
        <a href="#shop" aria-live="polite">Cart {cart}</a>
      </nav>
      <main id="top">
        <Journey onOpen={setSelected} />
        <Shop onOpen={setSelected} onAdd={addToCart} />
        <Info />
      </main>
      <Footer />
      <ProductView selected={selected} cart={cart} onAdd={addToCart} onClose={() => setSelected(null)} />
    </>
  )
}
