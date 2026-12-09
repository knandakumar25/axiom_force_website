/** Browser tests run against the real localhost website origin so Clerk secure development cookies survive reloads. */
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  // Credential-bearing browser state and traces must never be persisted as artifacts.
  reporter: 'line',
});
