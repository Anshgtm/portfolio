# Fieldwork Studio Portfolio

A freelance portfolio for a two-person web studio, built with HTML, CSS, JavaScript and Vite. It showcases SOLEN, Delhi Metro Route Planner, and Kiln & Crema.

## Branches

| Branch | Experience |
| --- | --- |
| [main](https://github.com/ihardik-dev/portfolio/tree/main) | Original portfolio with an interactive project stack, scroll-driven gallery, project dialogs and studio contact configuration. |
| [duo-frontend](https://github.com/ihardik-dev/portfolio/tree/duo-frontend) | Duo-inspired alternative with oversized typography, a moving film strip, a scroll-driven 3D project showcase and a full-screen menu. |

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```sh
git clone https://github.com/ihardik-dev/portfolio.git
cd portfolio
git switch main
npm install
npm run dev
```

Open the local URL printed by Vite. To try the alternative frontend, stop the server, switch branches and start it again.

```sh
git switch duo-frontend
npm run dev
```

To build and preview the production output on either branch

```sh
npm run build
npm run preview
```

## Customize

On `main`, edit `studio.js` for founder names, GitHub URLs, emails and the WhatsApp number. Use an international number with digits only for WhatsApp. Project content and links live in `app.js`.

On `duo-frontend`, edit the project links and contact placeholders directly in `index.html`. Its styles and interactions live in `duo.css` and `duo.js`. Replace the placeholder email, names, GitHub links and WhatsApp number before publishing.

Project screenshots are in `public/`. Both versions retain the original project order and include SEO and GEO in the studio content.

## Projects

1. [SOLEN](https://solen-clo.vercel.app/) — fashion storefront
2. [Delhi Metro Route Planner](https://delhi-metro-route-planner.pages.dev/) — interactive web app
3. [Kiln & Crema](https://kiln-and-crema.vercel.app/) — hospitality website
