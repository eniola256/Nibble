import { branches, email, phones } from '../content'

const order = [
  { title: 'Choose your bread', line: 'Add what you want to your cart.' },
  { title: 'Pick up or delivery', line: 'Collect from a bakery near you, or ask for home delivery.' },
  { title: 'Pay and track', line: 'Pay online and follow your order.' },
]

const reasons = [
  { title: 'Since 2004', line: 'Made by Sundry Foods Limited.' },
  { title: 'Freshly baked', line: 'Nibbles bread and Sun Crust, baked fresh.' },
  { title: 'Good ingredients', line: 'High-quality ingredients for consistent taste and texture.' },
]

const mapLink = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nibbles ${address}`)}`

export default function Info() {
  return (
    <>
      <section className="section">
        <h2>How ordering works</h2>
        <ol className="list three steps">
          {order.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.line}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2>Why Nibbles</h2>
        <ul className="list three">
          {reasons.map((r) => (
            <li key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Find us</h2>
        <ul className="list three">
          {branches.map((b) => (
            <li key={b.address}>
              <h3>{b.city}</h3>
              <p>{b.address}</p>
              <a href={mapLink(b.address)} target="_blank" rel="noreferrer" aria-label={`Map of ${b.address}`}>
                Open map
              </a>
            </li>
          ))}
        </ul>
        <p className="contact">
          {phones.map((n) => (
            <a key={n} href={`tel:${n}`}>
              {n}
            </a>
          ))}
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </section>
    </>
  )
}
