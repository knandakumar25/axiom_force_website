---
inclusion: always
---

# Technology and commands

- React, Vite, served by Nginx in Docker. Clerk for sign-in. The accounts API lives in the game repository (`../axiom_force_unity/accounts/`).

```powershell
./start.ps1                                   # database, API and site at http://localhost:5173
docker compose build website                  # compiles the site (npm is not installed on this PC)
docker compose run --rm playwright            # browser checks, after start.ps1
```

`playwright/README.md` covers the isolated Clerk and account checks.
