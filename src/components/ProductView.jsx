import { useEffect, useRef, useState } from 'react'
import { art } from '../art'

const ring = [art.wheat, art.egg, art.butter, art.flour, art.sugar, art.wheat]

export default function ProductView({ open, cart, onAdd, onClose }) {
  const dialog = useRef(null)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal()
  }, [open])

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
        <img className="product-loaf" src={art.sliced} alt="A sliced loaf of bread" />
      </div>

      <div className="details">
        <h2 id="product-name">Nibbles Loaf</h2>
        <p className="price">₦1,500 <small>sample price</small></p>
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
