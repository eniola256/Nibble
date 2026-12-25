import { useEffect, useRef, useState } from 'react'
import { branches, naira, products } from '../content'

const fields = {
  name: { label: 'Full name', autoComplete: 'name', check: (v) => v.length >= 2, error: 'Enter your name.' },
  phone: { label: 'Phone number', type: 'tel', autoComplete: 'tel', check: (v) => /^\+?[\d\s-]{10,15}$/.test(v), error: 'Enter a phone number, 10 to 15 digits.' },
  email: { label: 'Email (optional)', type: 'email', autoComplete: 'email', check: (v) => !v || /^\S+@\S+\.\S+$/.test(v), error: 'Enter a valid email, or leave it empty.' },
  address: { label: 'Delivery address', autoComplete: 'street-address', check: (v) => v.length >= 8, error: 'Enter the full delivery address.' },
}

// Front end only: it checks the details and shows a confirmation. Nothing is sent, stored or charged.
export default function Checkout({ cart, onChange, onClear }) {
  const [method, setMethod] = useState('pickup')
  const [errors, setErrors] = useState({})
  const [placed, setPlaced] = useState(null)
  const heading = useRef(null)

  const lines = Object.entries(cart).map(([id, qty]) => ({ id, qty, ...products[id] }))
  const total = lines.reduce((sum, line) => sum + line.price * line.qty, 0)
  const shown = method === 'delivery' ? ['name', 'phone', 'email', 'address'] : ['name', 'phone', 'email']

  // Move to the confirmation so screen reader and keyboard users hear it.
  useEffect(() => {
    if (!placed) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    heading.current.focus()
  }, [placed])

  const submit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const found = {}
    for (const name of shown) {
      if (!fields[name].check(data.get(name).trim())) found[name] = fields[name].error
    }
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return form.elements[first].focus()
    setPlaced({ name: data.get('name').trim(), total, method })
    onClear()
  }

  if (placed) {
    return (
      <div className="checkout done">
        <h1 ref={heading} tabIndex="-1">Thank you, {placed.name}</h1>
        <p>
          Your {placed.method} order comes to <strong>{naira(placed.total)}</strong>.
        </p>
        <p>This is a concept site, so no order was sent and nothing was charged.</p>
        <a className="button" href="#order">Back to the breads</a>
      </div>
    )
  }

  if (!lines.length) {
    return (
      <div className="checkout done">
        <h1>Your cart is empty</h1>
        <p>Pick a bread and it will show up here.</p>
        <a className="button" href="#order">Order bread</a>
      </div>
    )
  }

  return (
    <div className="checkout">
      <h1>Your order</h1>

      <ul className="lines">
        {lines.map((line) => (
          <li key={line.id}>
            <img src={line.image} alt="" />
            <div>
              <h2>{line.name}</h2>
              <p>{naira(line.price)} each</p>
              <button type="button" className="remove" onClick={() => onChange(line.id, 0)} aria-label={`Remove ${line.name}`}>
                Remove
              </button>
            </div>
            <div className="qty">
              <button type="button" onClick={() => onChange(line.id, line.qty - 1)} disabled={line.qty === 1} aria-label={`One less ${line.name}`}>−</button>
              <span>{line.qty}</span>
              <button type="button" onClick={() => onChange(line.id, line.qty + 1)} disabled={line.qty === 20} aria-label={`One more ${line.name}`}>+</button>
            </div>
            <strong className="line-total">{naira(line.price * line.qty)}</strong>
          </li>
        ))}
      </ul>

      <form className="summary" onSubmit={submit} noValidate>
        <fieldset>
          <legend>How do you want it?</legend>
          {['pickup', 'delivery'].map((value) => (
            <label key={value} className="choice">
              <input type="radio" name="method" value={value} checked={method === value} onChange={() => setMethod(value)} />
              {value === 'pickup' ? 'Pickup' : 'Delivery'}
            </label>
          ))}
        </fieldset>

        {shown.map((name) => {
          const f = fields[name]
          return (
            <label key={name}>
              {f.label}
              <input
                name={name}
                type={f.type ?? 'text'}
                autoComplete={f.autoComplete}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={`${name}-error`}
                onChange={() => setErrors((e) => ({ ...e, [name]: undefined }))}
              />
              <span className="error" id={`${name}-error`} aria-live="polite">{errors[name]}</span>
            </label>
          )
        })}

        {method === 'pickup' && (
          <label>
            Pickup branch
            <select name="branch">
              {branches.map((b) => (
                <option key={b.address}>{b.address}</option>
              ))}
            </select>
          </label>
        )}

        <label>
          Note (optional)
          <textarea name="note" rows="3" maxLength="200" />
        </label>

        <dl>
          {method === 'delivery' && (
            <div>
              <dt>Delivery fee</dt>
              <dd>Not set yet</dd>
            </div>
          )}
          <div className="total">
            <dt>{method === 'delivery' ? 'Total before delivery' : 'Total'}</dt>
            <dd>{naira(total)}</dd>
          </div>
        </dl>

        <button className="button" type="submit">Place order</button>
        <p className="note">Concept site. Prices are not official, and no order is sent.</p>
      </form>
    </div>
  )
}
