# White Knight Law ODR Tools — source

Upstream: https://github.com/dougdevitre/mediation (© Doug DeVitre, MIT).

This tree is the modified source built into `/odr/tools/`. White Knight Law changes:
- `app/quakerly-practices.jsx` — new Quakerly Practices layer.
- `src/main.jsx` — White Knight Law ODR branding and attribution.
- `index.html` — title plus a privacy script that clears this toolkit's
  `mediation-*` localStorage keys on page load/pagehide.

Build locally with Node 20+:

    npm ci
    npm run build

The built output is deployed by the White Knight Law site repo; do not commit
`node_modules/` or `dist/`.
