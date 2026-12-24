import { products } from '../content'

export default function Shop({ onOpen, onAdd }) {
  return (
    <section className="section" id="shop">
      <h2>Pick your Nibbles</h2>
      <ul className="cards">
        {Object.entries(products).map(([id, p]) => (
          <li key={id} className="card">
            <button className="card-image" onClick={() => onOpen(id)} aria-label={`View ${p.name}`}>
              <img className={p.small ? 'small' : undefined} src={p.image} alt="" />
            </button>
            <h3>{p.name}</h3>
            <p>
              {p.price} <small>sample</small>
            </p>
            <button className="button" onClick={onAdd} aria-label={`Add ${p.name} to cart`}>
              Add
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
