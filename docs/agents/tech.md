# Technology and commands

- React, Vite, served natively with `vite preview`. Clerk for sign-in. The accounts API lives in the game repository (`../axiom_force_unity/accounts/`).

```powershell
./start.ps1                                   # database, API and site at http://localhost:5173
npm run build                                 # compiles the site
./smoke.ps1                                   # browser checks, after start.ps1
```

Run only the checks the change affects; run everything only when the owner asks.

`playwright/README.md` covers the isolated Clerk and account checks.
