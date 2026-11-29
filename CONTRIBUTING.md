# Contributing

Use English for repository documentation, issues and pull requests. Report reproducible defects with harmless examples, including browser, steps and expected versus actual output.

Run `node --test tests/enigma.test.cjs` with Node.js 22 and the built-in browser Test control. Run the Playwright browser suite as described in [docs/TESTING.md](docs/TESTING.md). Add a regression test when changing the rotor implementation or UI behavior. Preserve the single-page design unless a change is justified. Clearly distinguish historical accuracy from the simulator's simplified behavior. Never market this cipher as modern secure encryption.

The repository does not currently have an explicit software license. Confirm permission with the maintainer before distributing derivatives or submitting contributions that require licensing terms. Respect third-party rights.
