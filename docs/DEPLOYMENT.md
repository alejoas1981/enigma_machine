# Deployment and publication

The repository homepage is https://enigma-machine.onrender.com/. The maintainer reports that the application is already in production. The hosting configuration and exact deployed commit are not independently verified.

This is a static HTML application. Serve the repository root over HTTPS with index.html as its entry point. There is no application server or package install step. The current Tailwind CDN script requires external network access; for stronger production reproducibility, consider compiling and self-hosting CSS in a separate reviewed change.

Before publishing a new revision, run the regression and [Playwright browser tests](TESTING.md), manually review the built-in Test control, verify the live page and its metadata, and check desktop/mobile layouts. The screenshot workflow captures the actual repository application in Chromium, not an illustration or proof of the live deployment. Its artifact is available from the workflow run.

The canonical URL, robots.txt and sitemap.xml target the existing Render homepage. They take effect on the live service only after the updated source is deployed.

Suggested GitHub description: Interactive Enigma-inspired rotor cipher simulator for exploring cryptography history, creating cipher puzzles and learning JavaScript.

Suggested topics: enigma, cryptography, historical-cipher, rotor-cipher, cipher, encryption, cryptography-education, javascript, html, tailwindcss, history, browser.

The homepage is already configured. Topics and repository description require repository settings access. An initial GitHub Release such as v1.0.0 may be published after the maintainer chooses the version and license and verifies the intended release commit. Do not infer the deployed commit from a documentation update.
