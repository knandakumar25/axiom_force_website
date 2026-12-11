# Axiom Force website

This React and Vite site serves Axiom Force and Axiom Force: Drift Circuit.
It uses Epic Games OAuth2 web sign-in backed by a Vercel serverless function (`api/epic-auth.js`).

## Local development

1. Copy `.env.example` to `.env` and set `VITE_EPIC_CLIENT_ID` to the public Epic web client ID.
2. Run `npm install` and `npm run build`.
3. Run `npm run preview` (or `vercel dev` if testing `/api/epic-auth` locally with server env vars `EPIC_CLIENT_ID`, `EPIC_CLIENT_SECRET`, and `EPIC_REDIRECT_URI`).

## Boundaries

- `api/epic-auth.js` exchanges the Epic OAuth2 authorization code for the player's Epic account ID and display name using `EPIC_CLIENT_SECRET` on the server.
- `src/App.jsx` keeps localized player routes and the bare `/auth/epic/callback` route; it owns route titles and navigation focus.
- `components/Navbar.jsx` and `Footer.jsx` own navigation. Closed mobile content is hidden from keyboard focus. Escape and language-driven menu closure restore toggle focus.
- `components/Showcase.jsx` holds campaign/operative presentation identifiers and shared content components.
- `src/auth/epicAuth.js` and `src/context/AuthContext.jsx` manage the Epic OAuth2 flow and `sessionStorage` state (`axiom_epic_user`) for the current browser tab.
- `public/images/showcase` contains unmodified copies of seven existing SpriteCook images; source paths, hashes and asset references are in root `spritecook-assets.json`.

## Verification

Run `npm run build` and `npm run lint` (or `npx eslint` on modified files).
