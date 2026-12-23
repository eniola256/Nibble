import { useEffect, useRef, useState } from 'react'
import { art } from '../art'

// Prices are samples.
const products = {
  classic: {
    name: 'Nibbles Loaf',
    price: '₦1,500',
    image: art.sliced,
    alt: 'A sliced loaf of bread',
    ring: [art.wheat, art.egg, art.butter, art.flour, art.sugar, art.wheat],
  },
  choc: {
    name: 'Chocolate Loaf',
    price: '₦2,000',
    image: art.chocSliced,
    alt: 'A sliced chocolate loaf',
    ring: [art.cocoaPod, art.chocBar, art.chunks, art.cocoa, art.beans, art.chunks],
  },
  banana: {
    name: 'Banana Bread',
    price: '₦2,500',
    image: art.bananaSliced,
    alt: 'Sliced banana bread',
    ring: [art.bananas, art.egg, art.butter, art.bananaSlices, art.cinnamon, art.banana],
  },
}

export default function ProductView({ flavour, cart, onAdd, onClose }) {
  const dialog = useRef(null)
  const [added, setAdded] = useState(false)
  const product = products[flavour] ?? products.classic

  useEffect(() => {
    if (flavour && !dialog.current.open) dialog.current.showModal()
  }, [flavour])

  const handleClose = () => {
    setAdded(false)
    onClose()
  }

  return (
    <dialog ref={dialog} className="product" onClose={handleClose} aria-labelledby="product-name">
      <button className="close" onClick={() => dialog.current.close()} aria-label="Close">×</button>

      <div className="orbit">
        {product.ring.map((src, i) => (
          <img key={i} src={src} alt="" style={{ '--a': `${i * 60 + 20}deg`, animationDelay: `${i * 0.05}s` }} />
        ))}
        <img className="product-loaf" src={product.image} alt={product.alt} />
      </div>

      <div className="details">
        <h2 id="product-name">{product.name}</h2>
        <p className="price">{product.price} <small>sample price</small></p>
        <button
          className="button"
          onClick={() => {
            onAdd()
            setAdded(true)
          }}
        >
          Add to cart
        </button>
        <p className="status" role="status">{added ? `Added. ${cart} in your cart.` : ''}</p>
      </div>
    </dialog>
  )
}
