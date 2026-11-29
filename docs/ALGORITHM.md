# Algorithm and API

The application implements fixed rotors I, II and III and Reflector B. Each rotor maps an index through its wiring, taking its current position into account. Reverse wiring is computed at construction. The signal travels from the right rotor to the left, through the reflector and back.

The input key must be nonblank. Each UTF-16 code unit contributes to one of the three positions, selected by its index modulo 3. Each position is reduced modulo 26, so the complete initial state has at most 17,576 possibilities. Different keys can produce identical states. The simulator does not implement a password-hardening function.

Before processing each ASCII letter, the right rotor steps, the middle rotor steps if the right rotor is at its notch, and the left rotor steps if the middle rotor is at its notch. This is the implementation's simplified cascade, not authentic historical double stepping. Other characters do not advance the rotors. Every output character is uppercased where applicable. Some Unicode uppercase transformations can change text length or introduce ASCII letters, so arbitrary Unicode text is not necessarily reversible.

The public browser API exposes `setKey(key)`, `encrypt(text)`, `decrypt(text)` and `run({ key, text, mode })`. Each encrypt/decrypt call resets the rotors. `run` requires nonempty key, text and mode, and accepts only encrypt or decrypt.

Example: key demo-key, plaintext HELLO WORLD, ciphertext UCFGU RFJBW. This is an implementation-specific regression vector, not a historical test vector.

There is no authentication, integrity check, randomized nonce, modern cryptographic key derivation or confidential messaging transport. Use only harmless educational examples.
