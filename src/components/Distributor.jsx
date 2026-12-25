import { useRef, useState } from 'react'
import { email, phones } from '../content'

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name', check: (v) => v.length >= 2, error: 'Enter your name.' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', check: (v) => /^\+?[\d\s-]{10,15}$/.test(v), error: 'Enter a phone number, 10 to 15 digits.' },
  { name: 'city', label: 'City', autoComplete: 'address-level2', check: (v) => v.length >= 2, error: 'Enter your city.' },
]

// Concept only: the form checks the input, then says plainly that nothing was sent.
export default function Distributor() {
  const dialog = useRef(null)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const found = {}
    for (const f of fields) {
      if (!f.check(data.get(f.name).trim())) found[f.name] = f.error
    }
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) form.elements[first].focus()
    else setDone(true)
  }

  const reset = () => {
    setErrors({})
    setDone(false)
  }

  return (
    <>
      <button className="button" onClick={() => dialog.current.showModal()}>Become a distributor</button>
      <dialog ref={dialog} className="product distributor" onClose={reset} aria-labelledby="distributor-title">
        <button className="close" onClick={() => dialog.current.close()} aria-label="Close">×</button>
        <h2 id="distributor-title">Become a distributor</h2>
        {done ? (
          <p role="status">
            This is a concept site, so nothing was sent. To apply, contact Nibbles on {phones.join(' or ')}, or at {email}.
          </p>
        ) : (
          <form onSubmit={submit} noValidate>
            {fields.map((f) => (
              <label key={f.name}>
                {f.label}
                <input
                  name={f.name}
                  type={f.type ?? 'text'}
                  autoComplete={f.autoComplete}
                  aria-invalid={Boolean(errors[f.name])}
                  aria-describedby={`${f.name}-error`}
                  onChange={() => setErrors((e) => ({ ...e, [f.name]: undefined }))}
                />
                <span className="error" id={`${f.name}-error`} aria-live="polite">{errors[f.name]}</span>
              </label>
            ))}
            <button className="button" type="submit">Send</button>
          </form>
        )}
      </dialog>
    </>
  )
}
