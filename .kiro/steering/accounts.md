---
inclusion: fileMatch
fileMatchPattern: ["src/api/**/*", "src/auth/**/*", "src/context/**/*", "src/components/AccountAccess.jsx", "src/pages/BrowserAuth.jsx"]
---

# Sign-in boundaries

- API tokens are kept in memory only (`api/tokens.js`). Do not persist them.
- Only `pages/BrowserAuth.jsx` submits the desktop game's approval. Nothing else may approve a pending request.
- Only the **publishable** Clerk key belongs in this repository's `.env`; the secret key stays with the API.
- Changes here can affect store privacy rules: apply the `app-store-compliance` skill.
