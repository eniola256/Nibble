import { useState } from 'react'
import Footer from './components/Footer'
import Journey from './components/Journey'
import Loader from './components/Loader'
import ProductView from './components/ProductView'

export default function App() {
  const [cart, setCart] = useState(0)
  const [flavour, setFlavour] = useState(null) // which product view is open

  return (
    <>
      <Loader />
      <main>
        <Journey cart={cart} onOpen={setFlavour} />
      </main>
      <Footer />
      <ProductView flavour={flavour} cart={cart} onAdd={() => setCart((n) => n + 1)} onClose={() => setFlavour(null)} />
    </>
  )
}
