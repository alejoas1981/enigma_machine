# Testing

The application is a standalone HTML file. Node.js and Playwright are development-only tools; they are not required to use or deploy the page.

## Unit and regression tests

`npm test` (or `node --test tests/enigma.test.cjs`) executes the actual inline JavaScript in a simulated DOM and validates the deterministic cipher, round-trip behavior, mixed characters, long input, API errors and safe text rendering.

## Browser end-to-end tests

Use Node.js 22 and npm:

```bash
npm install
npx playwright install
npm run test:e2e
```

On Linux CI, browser system dependencies are installed using `npx playwright install --with-deps`. Run a single browser with `npm run test:e2e -- --project=chromium`. Open a report using `npm run test:e2e:report`.

Playwright automatically starts a local HTTP server on port 8765. Tests use the actual checked-out application, not the live Render service. The test matrix covers Chromium, Firefox, WebKit and mobile Chromium emulation. Functional tests stub the external Tailwind script to avoid unrelated network failures. The responsive layout test explicitly loads the real script and depends on CDN availability.

Scenarios include initial and blank-key states, controls, fixed cipher vectors, changing and clearing keys, repeated encryption, mixed characters and emoji, empty and long multiline messages, the built-in tests, browser API validation, literal text rendering, keyboard interaction, fresh-session storage, responsive layout and public SEO metadata.

CI uploads the HTML report and failure traces/screenshots. These checks are regression evidence, not proof of complete branch coverage, historical accuracy, full accessibility or modern cryptographic security. No sensitive data should be used in tests.
