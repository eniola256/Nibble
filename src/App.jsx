import { useState } from 'react'
import Footer from './components/Footer'
import Journey from './components/Journey'
import Loader from './components/Loader'
import ProductView from './components/ProductView'

export default function App() {
  const [cart, setCart] = useState(0)
  const [open, setOpen] = useState(false)

  return (
    <>
      <Loader />
      <main>
        <Journey cart={cart} onOpen={() => setOpen(true)} />
      </main>
      <Footer />
      <ProductView open={open} cart={cart} onAdd={() => setCart((n) => n + 1)} onClose={() => setOpen(false)} />
    </>
  )
}
