// Product names, branches and contacts come from https://nibblesbakery.ng/ (read 23 Dec 2026).
// The site lists no prices or sizes, so every price here is a sample.
import { art } from './art'

export const naira = (amount) => `₦${amount.toLocaleString('en-NG')}`

export const products = {
  loaf: { name: 'Nibbles Loaf', price: 1500, image: art.loaf, view: art.sliced },
  jumbo: { name: 'Suncrust Jumbo', price: 2000, image: art.suncrust, view: art.suncrust },
  buns: { name: 'Nibbles Tea Buns', price: 800, image: art.teaBuns, view: art.teaBuns },
  mini: { name: 'Suncrust Mini', price: 700, image: art.suncrust, view: art.suncrust, small: true },
}

export const branches = [
  { city: 'Lagos', address: '125 Okota Road, Okota, Lagos' },
  { city: 'Abuja', address: 'Plot 37, Cadestral Zone, Dawaki, Abuja' },
  { city: 'Port Harcourt', address: '13 Trans Amadi Road, Port Harcourt' },
  { city: 'Port Harcourt', address: '69/70 Ordinance Roads, Trans Amadi, Port Harcourt' },
  { city: 'Akure', address: 'Oba Ile Road, Alagbakara, Akure' },
]

export const phones = ['07002786379', '08156592811']
export const email = 'info@sundryfood.com'
