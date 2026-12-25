import { branches, email, phones } from '../content'
import Distributor from './Distributor'

const mapLink = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nibbles ${address}`)}`

export default function About() {
  return (
    <div className="about">
      <h1>About Nibbles</h1>
      <p>
        Nibbles bread is made by Sundry Foods Limited, in business since 2004. The range is the Nibbles Loaf, Nibbles Tea Buns and
        Suncrust in Jumbo and Mini, freshly baked with high-quality ingredients.
      </p>

      <h2>Branches</h2>
      <ul className="branches">
        {branches.map((b) => (
          <li key={b.address}>
            <a href={mapLink(b.address)} target="_blank" rel="noreferrer">
              <strong>{b.city}</strong> {b.address}
            </a>
          </li>
        ))}
      </ul>

      <p className="contact">
        {phones.map((n) => (
          <a key={n} href={`tel:${n}`}>{n}</a>
        ))}
        <a href={`mailto:${email}`}>{email}</a>
      </p>

      <Distributor />

      <p><small>Unofficial redesign concept. Not affiliated with Nibbles Bakery. Images and prices are samples.</small></p>
    </div>
  )
}
