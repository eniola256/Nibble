# Nibbles redesign concept

Unofficial redesign of https://nibblesbakery.ng/ for a before-and-after video. Not a client job.
React + Vite, phone first. No backend. The checkout is front end only: no payment, and nothing is sent.

## Run it

```bash
npm install
npm run dev              # on this computer
npm run dev -- --host    # also open it on your phone (same Wi-Fi)
```

## Status

| Part | State |
| --- | --- |
| Loader, hero, bread slides, product view, footer | Built, waiting for review |
| Bread images | AI-generated stand-ins, not real Nibbles products. Ingredients are still drawings |
| Cart and checkout | Built. Front end only; the cart empties on refresh |
| Branches and contacts | Added from the official site |
| Copy, ingredients, price | Placeholders. Check before filming |

## Where things are

- `src/content.js` - products, sample prices, branches, contacts
- `src/art.js` - image paths. Put your cut-outs in `public/img/` and change them here
- `src/components/` - Loader, Journey (hero and bread slides), ProductView, Checkout, About, Distributor
- `src/App.css` - all styles

The loader plays on every page load, unless reduced motion is on.

## Change log

Newest first. Every change gets an entry: what changed, why, and which files.

### 2026-12-25

- Made the hero loaf smaller, about three quarters of its old width (`App.css`). Its size on the bread slides is unchanged.
- Replaced the four bread drawings with AI-generated photos, backgrounds removed (`public/img/*.webp`, `src/art.js`). Suncrust Jumbo and Mini share one image.
- Added a cart and checkout at `#cart` (`Checkout.jsx`, `App.jsx`, `App.css`): quantities, remove, pickup branch or delivery address, form checks and a confirmation. Prices are now numbers in `content.js` so they can be added up. No payment or delivery fee.
- Made the float bigger and a little faster, with a slight tilt.
- The breads now float gently, except with reduced motion.
- Replaced the "sample price" labels and the long disclaimer with one short concept line on the bread slides, product view and About. Prices are still invented.
- Smoother bread animation: the motion eases toward the scroll position, breads slide past each other instead of fading on top of one another, and only transforms and opacity change per frame (`Journey.jsx`, `App.css`).
- The homepage is now only the hero. "Order bread" opens the breads (`#order`), and a new About link opens `#about` with the bakery's story, branches, contacts and the distributor form (`About.jsx` replaces `Footer.jsx`).
- The cart is now Google's Material Symbols cart icon with a count, embedded as SVG (`CartIcon.jsx`).
- Ordering is now one bread at a time: hero, then four bread slides with Back, Next, a dot indicator and "Add to cart". Scrolling still animates between them (`Journey.jsx`).
- Removed the product card grid, "How ordering works" and "Why Nibbles".
- Footer now has the branches, contacts and a "Become a distributor" form (`Footer.jsx`, `Distributor.jsx`). The form checks input but sends and stores nothing.

### 2026-12-24

- Added content sections: product cards (`Shop.jsx`), how ordering works, why Nibbles, and branches with map links and contacts (`Info.jsx`). Facts are in `src/content.js`, taken from nibblesbakery.ng. Prices are samples.
- Scroll steps now show the real breads (Loaf, Tea Buns, Suncrust). Removed the chocolate and banana concepts and their art.
- The top bar now stays visible on the whole page. The footer is shorter.
- The ordering steps, including delivery and online payment, restate the bakery's site. No checkout exists in this concept.
- Added "Loading" with three animated dots under the loader (`Loader.jsx`, `App.css`).
- The loader now plays on every page load instead of only the first visit (`Loader.jsx`).
- Replaced the "Baked" step with "Banana": banana bread with its own ingredients and product view (sample price). Six new drawings in `public/img/`. Confirm Nibbles sells it before filming.
- Replaced the "Risen" step with "Chocolate": the loaf swaps to a chocolate bread with its own ingredients and its own product view (sample price). Seven new drawings in `public/img/`.
- The chocolate bread is a concept addition. Check whether Nibbles sells one before filming.
- Added a big-screen layout (landscape, 896px and wider) for the hero, scroll scene, product view and footer (`App.css`, `ProductView.jsx`, `Journey.jsx`).
- Replaced the "Unofficial concept" label in the top bar with a Nibbles wordmark. The footer still says it is unofficial.
- Fixed: with reduced motion on, the loaf and step text stayed offset and tilted in the production build.
- Checked in Chromium at 1440x800, 1280x620 and 375x740. Not checked on a real device or Safari.

### 2026-12-23 (build)

- Added the loader (`Loader.jsx`), one continuous hero and scroll scene (`Journey.jsx`), the product view with a cart count (`ProductView.jsx`) and a short footer (`Footer.jsx`).
- Rewrote `App.jsx` and `App.css`; added `src/art.js` and seven drawn stand-in images.
- Reduced motion gets the same content without the loader or scroll effects.
- Removed unused Vite template files (`src/index.css`, `src/assets/`, old icons and placeholder loaf).
- Added a favicon and description in `index.html`.
- Checked: lint, production build, screenshots at 375x740 and 360x640 in Chromium. Not tested on a real phone or in Safari.

### 2026-12-23 (review)

- Reviewed the v2 build and the three reference recordings (Humo, Intercomm, My Frida).
- Proposed a new phone layout for the hero and scroll scene.
- Replaced the default Vite README with this one (`README.md`).
- Noted: `src/index.css` is left over from the Vite template and is not imported anywhere.
- No app code changed.
