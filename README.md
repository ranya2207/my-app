# my-app

Next.js 15 (Pages Router, JavaScript) calculator with Cypress E2E tests.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Run tests

Start the app, then run Cypress:

```bash
npm run build
npm start          # in one terminal
npm run cypress:run  # in another
```

Or open the Cypress UI:

```bash
npm run cypress:open
```

## Calculator

Digits 0-9, operators + - * /, equals (=), clear (C), and an E button
for scientific notation (e.g. 5E3 = 5000). Equals evaluates the typed
expression with `eval`.

## CI

`.github/workflows/ci.yaml` runs the Cypress suite on every push.
