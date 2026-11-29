<h1 align="center">Enigma Machine</h1>
<p align="center"><strong>Step into the history of cryptography.</strong></p>
<p align="center">An interactive, browser-based simulation inspired by the legendary Enigma rotor cipher.</p>

<p align="center">
  <a href="https://enigma-machine.onrender.com/"><img src="https://img.shields.io/badge/Live%20demo-Launch%20Enigma-2563eb?style=for-the-badge" alt="Launch live demo"></a>
  <a href="https://github.com/alejoas1981/enigma_machine/actions/workflows/ci.yml"><img src="https://github.com/alejoas1981/enigma_machine/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <img src="https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript ES6">
  <img src="https://img.shields.io/badge/HTML-5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</p>

<p align="center"><a href="https://enigma-machine.onrender.com/">Live website</a> · <a href="#quick-start">Quick start</a> · <a href="#javascript-api">JavaScript API</a> · <a href="docs/HISTORY.md">History</a> · <a href="SECURITY.md">Security</a></p>

Imagine sending a coded message across time. More than a century after the first Enigma patents, explore the ideas behind one of history's best-known cipher machines from your own browser. Create a cipher puzzle, share the resulting text with a friend, and let them discover the original message using the same demonstration key.

No account, installation or build process is needed. The cipher runs in the browser.

> **Educational use only.** This simplified Enigma-inspired cipher is not modern secure encryption. Do not use it to protect private conversations, credentials or sensitive information.

## Live application

**[Launch Enigma Machine](https://enigma-machine.onrender.com/)**

The maintainer reports an existing production deployment on Render. The repository's configured homepage points to this address. The exact deployed commit has not been independently established.

<p align="center">
  <img width="670" alt="Existing Enigma Machine interface showing key, message, encrypt and decrypt controls, and results" src="https://github.com/user-attachments/assets/d1b9221c-1d25-4c53-9844-f2512a682d28">
</p>

*Existing project screenshot retained from the original README. New desktop and mobile captures of the repository version are produced by the [screenshots workflow](https://github.com/alejoas1981/enigma_machine/actions/workflows/screenshots.yml).*

## Features

- Three rotors using historical I, II and III wirings, plus Reflector B.
- Reversible enciphering and deciphering with a matching demonstration key.
- Deterministic initialization from a nonblank key string.
- Interactive Encrypt, Decrypt and Test controls.
- JavaScript API for experimentation in the browser console.
- Responsive, single-page HTML interface styled with Tailwind CSS.
- Client-side cipher computation with no application backend or message-delivery feature.

## A brief journey through history

On 23 February 1918, German engineer Arthur Scherbius filed a patent application for a rotor-based cipher apparatus. Commercial Enigma machines appeared in 1923. Later versions were adopted for German military communications.

In the 1930s, Polish cryptanalysts Marian Rejewski, Jerzy Różycki and Henryk Zygalski made crucial breakthroughs. Their work helped lay the foundations for subsequent British codebreaking efforts at Bletchley Park during the Second World War.

This project is inspired by the rotor principle, not a historically exact reconstruction or a secure messaging system. Read the [historical notes and sources](docs/HISTORY.md).

## Quick start

1. Open the [live application](https://enigma-machine.onrender.com/).
2. Enter a demonstration key, for example `demo-key`.
3. Enter a harmless message such as `HELLO WORLD`.
4. Select **Encrypt**. For this example the current implementation produces `UCFGU RFJBW`.
5. Copy the ciphertext and send it to a friend as a puzzle through your preferred messaging application.
6. On the Enigma page, use the same demonstration key and ciphertext, then select **Decrypt**.

The recovered message is `HELLO WORLD`. Changing the key in the interface clears the message field. The application does not send messages itself.

## How it works

The supplied key is reduced to three starting rotor positions by summing character codes modulo 26. The fixed rotors advance before each ASCII letter and transform the signal through the reflector and back through the rotors. Encryption and decryption reset the positions and use the same reciprocal process.

Only ASCII letters A–Z (including lowercase a–z) are ciphered. The output is uppercased, including non-ASCII characters that have uppercase equivalents. Numbers, spaces and punctuation are not encrypted.

This is a simplified implementation without a configurable plugboard or historically exact stepping and ring settings. There are at most 26³ = 17,576 starting position combinations. A longer input key does not expand that space. See [technical documentation](docs/ALGORITHM.md).

## JavaScript API

Open the browser console on the application page:

```js
EnigmaAPI.setKey('demo-key');
const ciphertext = EnigmaAPI.encrypt('HELLO WORLD');
const plaintext = EnigmaAPI.decrypt(ciphertext);

const result = EnigmaAPI.run({
  key: 'demo-key',
  text: 'HELLO WORLD',
  mode: 'encrypt'
});
```

All examples use non-sensitive demonstration values. The output is deterministic.

## Run locally

Clone the repository and open `index.html` in a browser. Alternatively, serve the repository over a local HTTP server:

```bash
git clone https://github.com/alejoas1981/enigma_machine.git
cd enigma_machine
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. Internet access is needed for the current external Tailwind styling script. No npm installation is required to run the application.

## Testing

Click **Test** in the application for the built-in checks. For automated regression tests, use Node.js 22:

```bash
node --test tests/enigma.test.cjs
```

For cross-browser end-to-end testing (Chromium, Firefox, WebKit and mobile Chromium):

```bash
npm install
npx playwright install
npm run test:e2e
```

GitHub Actions runs both test suites and publishes Playwright reports. See [testing documentation](docs/TESTING.md) and [deployment and verification](docs/DEPLOYMENT.md).

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Interface, rotor implementation and JavaScript API |
| `tests/` | Automated regression tests against the actual inline script |
| `docs/` | Historical, technical and deployment documentation |
| `.github/` | CI, screenshot workflow and contribution templates |

## Security and privacy

No application code sends the entered key or message to a server. However, the page loads a third-party Tailwind script and the host may process request logs. Do not enter sensitive information. The cipher does not authenticate messages or protect against modern cryptanalysis. Read [SECURITY.md](SECURITY.md) and [PRIVACY.md](PRIVACY.md).

## Support and author

Created by [Aleksey Savchenko](https://github.com/alejoas1981).

[Report a bug](https://github.com/alejoas1981/enigma_machine/issues/new/choose) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Releases](https://github.com/alejoas1981/enigma_machine/releases)

No explicit software license has been published for this repository. Public visibility alone does not grant permission to redistribute or modify the code outside the applicable GitHub terms. See [licensing status](docs/LICENSING.md).
