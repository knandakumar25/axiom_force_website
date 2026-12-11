# Sign-in boundaries

- `EPIC_CLIENT_SECRET` lives only in Vercel environment variables and `api/epic-auth.js`. Never expose it with `VITE_`.
- Only `VITE_EPIC_CLIENT_ID` belongs in client-side env configuration.
- Epic session state (`axiom_epic_user`) is held in `sessionStorage` for the current browser tab; guest, Google, and Apple sign-in are games-only.
