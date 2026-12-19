# Sarvesh Revanath Kumbharde | Profile Card

A responsive portfolio card for Sarvesh Revanath Kumbharde, a software developer based in Pune, Maharashtra. The card brings together a short bio, technical skills, and direct contact links on one page.

The app runs entirely in the browser. It requires no backend, database, API keys, or environment variables.

## Run locally

Use Node.js 22.12 or later with npm. From the project root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). Press Ctrl+C to stop the server.

## Features

- **Responsive layout.** The card adapts to the viewport, wraps skill badges, and stacks contact links on smaller screens.
- **Light and dark themes.** The first visit follows the device preference. The switch saves the selected theme in `localStorage` under `theme`. If storage is blocked, the switch still works until the page reloads.
- **Accessible controls.** The theme switch supports keyboard input and announces its state to screen readers. Interactive elements have visible focus indicators, and the switch respects reduced-motion preferences.
- **Direct contact.** Email and phone links open the device's configured email or calling app.

## Technology

| Tool | Purpose |
| --- | --- |
| React 19 | Profile, skills, contact, and theme components |
| Vite 7 | Local development and production builds |
| Tailwind CSS 4 | Responsive styling and dark mode |
| Lucide React and Simple Icons | Interface icons and technology logos |
| Fontsource | Locally bundled Plus Jakarta Sans font |

## Update the profile

| File | What to edit |
| --- | --- |
| [src/main.jsx](src/main.jsx) | Change the name, role, location, bio, and image descriptions in `Profile`. Edit the `skills` array for badges and `ContactDetails` for email and phone. |
| [public/profile.png](public/profile.png) | Replace the portrait and browser tab icon. The card crops the portrait into a circle aligned to the top. |
| [public/cover.png](public/cover.png) | Replace the cover banner. Its text is part of the image, so update the alternative text in `Profile` when replacing it. |
| [index.html](index.html) | Update the page title, description, favicon, or theme initialization before the first paint. |
| [src/styles.css](src/styles.css) | Adjust the background pattern, card shadow, font, and theme switch styling. |

## Build and preview

```sh
npm run build
npm run preview
```

The build creates a `dist/` directory. Open the preview URL printed by Vite to check the production build. To deploy at the root of a static site, publish the contents of `dist/`.

## Contact

- [sarveshkumbharde@gmail.com](mailto:sarveshkumbharde@gmail.com)
- [+91 9175991442](tel:+919175991442)
