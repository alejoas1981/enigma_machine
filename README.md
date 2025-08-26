# Enigma Machine (Browser Version)

**A simplified historical Enigma machine simulation in the browser.**

This project implements a working Enigma cipher machine entirely in a single HTML file with embedded JavaScript (ES6) and Tailwind CSS for UI styling. The machine simulates three rotors with fixed wiring and a fixed reflector, allowing encryption and decryption of Latin letters. Non-Latin characters, numbers, and punctuation pass through unchanged.

<img width="670" height="918" alt="image" src="https://github.com/user-attachments/assets/d1b9221c-1d25-4c53-9844-f2512a682d28" />


## Features

* **Rotor-based encryption/decryption**: Three rotors and a reflector implement the classical Enigma stepping logic (simplified).
* **Symmetric encryption**: Same process for encryption and decryption; starting positions derived from the key.
* **Flexible key**: Any string is allowed; rotor positions initialized deterministically from the key.
* **UI**: Input for key and text, buttons for Encrypt, Decrypt, and Test, and a result display. UI elements are disabled until a key is entered.
* **Global JS API** (`EnigmaAPI`):

```js
EnigmaAPI.setKey('mySecretKey');
const encrypted = EnigmaAPI.encrypt('HELLO WORLD');
const decrypted = EnigmaAPI.decrypt(encrypted);
const result = EnigmaAPI.run({key: 'mySecretKey', text: 'HELLO', mode: 'encrypt'});
```

## Usage

1. Open `index.html` in a modern browser.
2. Enter a key in the Key field (e.g., `rTVUstr1$tsYY`).
3. Enter the text to encrypt or decrypt.
4. Click Encrypt or Decrypt to see the result.
5. Click Test to run built-in validation tests.

## Notes

* Input text is converted to uppercase for encryption/decryption.
* Non-Latin characters, numbers, and punctuation remain unchanged.
* The algorithm is educational and not secure for real cryptography.
* Entire functionality is in one file; no build tools required.

## Acceptance Tests

* Simple cycle: `encrypt` → `decrypt` returns original text in uppercase.
* Non-Latin characters remain unchanged.
* Empty key triggers error.
* Long texts and keys are handled without issues.

## Life example
* https://enigma-machine.onrender.com

