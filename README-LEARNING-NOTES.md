# CamTravel React Learning Notes

This project is a beginner-friendly React + Vite travel website example.

## 1. Install and run

Open the terminal in the CamTravel project folder:

```bash
npm install
npm run dev
```

Vite will show a local address, usually `http://localhost:5173`. Open it in your browser.

To check whether the project can be built for production:

```bash
npm run build
```

## 2. Folder responsibilities

- `public/`: static files served directly. A file at `public/images/map.png` can be used as `/images/map.png`.
- `src/assets/`: files imported into JavaScript modules, such as images and icons.
- `src/components/`: reusable pieces of the interface.
- `src/components/layout/`: site-wide elements shared by pages, such as Navbar and Footer.
- `src/components/home/`: components used to build the home page.
- `src/pages/`: full pages connected to URL routes.
- `src/data/`: content data separated from visual components.
- `src/styles/`: optional shared CSS. Component-specific CSS is beside its component in this starter.
- `main.jsx`: starts React and enables BrowserRouter.
- `App.jsx`: contains the shared layout and URL routes.
- `index.css`: global styles and design variables.
- `App.css`: shared page-level styles.

## 3. Understand the component tree

```text
main.jsx
└── App.jsx
    ├── ScrollToTop
    ├── Navbar
    ├── Routes
    │   ├── Home
    │   │   ├── HeroSection
    │   │   ├── PopularPlaces
    │   │   │   └── DestinationCard (repeated for each destination)
    │   │   └── WhyChooseUs
    │   ├── Destinations
    │   │   └── DestinationCard (reused)
    │   ├── About
    │   └── Contact
    └── Footer
```

## 4. Important React ideas

### Components
A component is a JavaScript function that returns JSX. Example: `function Navbar() { return <nav>...</nav> }`.

### Import and export
`export default Navbar` makes the component available to other files.
`import Navbar from './components/layout/Navbar.jsx'` brings it into another file.

### JSX
JSX looks like HTML but is written inside JavaScript. Use `className` instead of `class`.

### Props
Props pass information from a parent component to a child component.
`<DestinationCard destination={place} />` sends the `place` object to the card.
Inside the child, receive it with `function DestinationCard({ destination })`.

### Array map
`destinations.map(...)` repeats a component for each object in the array.
Always give repeated elements a stable `key`, such as `key={place.id}`.

### State
`useState` stores a value that can change. The hero uses it to remember the active slide.
`setActiveSlide(1)` changes the slide and React redraws the component.

### Events
`onClick={showNext}` runs a function when a button is clicked.
`onSubmit={handleSubmit}` handles a form submission.

### Routing
`BrowserRouter` enables page navigation.
`Routes` contains route definitions.
`Route path="/about" element={<About />}` displays About when the URL is `/about`.
`NavLink` creates navigation links and can style the active link.

## 5. How to add another destination

Open `src/data/destinations.js` and add a new object inside the array:

```js
{
  id: 7,
  name: 'Your place name',
  location: 'Province',
  description: 'Write a short description.',
  image: 'https://your-image-url.jpg',
  popular: false,
},
```

Use a unique `id`. The card appears automatically because the page maps over the array.

## 6. How to use your own images

Put image files in `src/assets/images/`, then import them in `destinations.js`:

```js
import angkorImage from '../assets/images/angkor-wat.jpg'
```

Then set `image: angkorImage` in the matching destination object.

Alternatively, put images in `public/images/` and use a path such as `image: '/images/angkor-wat.jpg'`.

## 7. How to add a page

1. Create a file in `src/pages/`, for example `Services.jsx`.
2. Write and export a React component.
3. Import it into `src/App.jsx`.
4. Add a route: `<Route path="/services" element={<Services />} />`.
5. Add a `NavLink` in `Navbar.jsx` if you want it in the menu.

## 8. How to change the website design

- Main teal color: edit `--teal` in `src/index.css`.
- Mint section background: edit `--mint` or `.popular-section` in its CSS.
- Navbar: `src/components/layout/Navbar.css`.
- Hero: `src/components/home/HeroSection.css`.
- Destination cards: `src/components/home/DestinationCard.css`.
- Footer: `src/components/layout/Footer.css`.

## 9. Common mistakes

- Check every import path. `../` means go up one folder; `./` means the current folder.
- File names and import capitalization must match.
- React component names should start with a capital letter.
- Use `className`, not `class`, in JSX.
- Use `key` when rendering arrays with `.map()`.
- If you add React Router, make sure `<BrowserRouter>` wraps `<App />` in `main.jsx`.
- If a new CSS file does not apply, check that the component imports it.
- The contact form is only a front-end demo. It does not send email or save messages.

## 10. Practice order

1. Read `main.jsx` and `App.jsx`.
2. Read `Navbar.jsx`, then change its menu text.
3. Read `Home.jsx` and identify the three home components.
4. Read `HeroSection.jsx` and test the slide buttons.
5. Read `destinations.js` and add one destination.
6. Read `DestinationCard.jsx` and change the card layout.
7. Read the CSS files and change colors, spacing, and font sizes.
8. Read `App.jsx` and add a new page route.

Tip: Do not try to memorize every line. Understand what each file is responsible for, then change one small thing and test it.
