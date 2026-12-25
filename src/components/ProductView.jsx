import { useEffect, useRef, useState } from 'react'
import { art } from '../art'
import { naira, products } from '../content'

const ring = [art.wheat, art.egg, art.butter, art.flour, art.sugar, art.wheat]

export default function ProductView({ selected, cart, onAdd, onClose }) {
  const dialog = useRef(null)
  const [added, setAdded] = useState(false)
  const product = products[selected] ?? products.loaf

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal()
  }, [selected])

  const handleClose = () => {
    setAdded(false)
    onClose()
  }

  return (
    <dialog ref={dialog} className="product" onClose={handleClose} aria-labelledby="product-name">
      <button className="close" onClick={() => dialog.current.close()} aria-label="Close">×</button>

      <div className="orbit">
        {ring.map((src, i) => (
          <img key={i} src={src} alt="" style={{ '--a': `${i * 60 + 20}deg`, animationDelay: `${i * 0.05}s` }} />
        ))}
        <img className="product-loaf" src={product.view} alt={product.name} />
      </div>

      <div className="details">
        <h2 id="product-name">{product.name}</h2>
        <p className="price">{naira(product.price)}</p>
        <p className="note">Concept site. Not Nibbles’ official prices.</p>
        <button
          className="button"
          onClick={() => {
            onAdd(selected)
            setAdded(true)
          }}
        >
          Add to cart
        </button>
        <p className="status" role="status">{added && (
            <>
              Added. <a href="#cart" onClick={() => dialog.current.close()}>View cart ({cart})</a>
            </>
          )}</p>
      </div>
    </dialog>
  )
}
