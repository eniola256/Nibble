import { branches, email, phones } from '../content'
import Distributor from './Distributor'

const mapLink = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nibbles ${address}`)}`

export default function Footer() {
  return (
    <footer className="footer">
      <p className="wordmark">Nibbles</p>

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
    </footer>
  )
}
