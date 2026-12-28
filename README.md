# @mcansh/tailwind-var

easily expose your tailwind config colors as CSS Custom Properties

```js
const { addVariablesForColors } = require("@mcansh/tailwind-var");

/** @type {import('tailwindcss').Config} */
module.exports = {
  // ... your tailwind config
  plugins: [addVariablesForColors()],
};
```

## Development

Use Node 22.18 or a later 22.x release, and pnpm 7. `tsup` 9 also supports Node 24.11+ and 26+.

```
pnpm install
pnpm --filter ./packages/* --filter ./example build
```
