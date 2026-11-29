const { test, expect } = require('@playwright/test');

const key = 'demo-key';
const plaintext = 'HELLO WORLD';
const ciphertext = 'UCFGU RFJBW';

function controls(page) {
  return {
    key: page.locator('#keyInput'),
    message: page.locator('#textInput'),
    encrypt: page.getByRole('button', { name: 'Encrypt', exact: true }),
    decrypt: page.getByRole('button', { name: 'Decrypt', exact: true }),
    test: page.getByRole('button', { name: 'Test', exact: true }),
    result: page.locator('#resultDisplay'),
  };
}

// Functional tests must not depend on the availability of the external CSS CDN.
// The separate layout test below loads the real stylesheet script.
test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.title !== 'responsive layout keeps the controls inside the viewport') {
    await page.route('https://cdn.tailwindcss.com/**', route =>
      route.fulfill({ contentType: 'application/javascript', body: '' }));
  }
  await page.goto('/');
});

test('initial state and whitespace-only key disable actions', async ({ page }) => {
  const ui = controls(page);
  await expect(page.getByRole('heading', { name: 'Enigma Machine', exact: true })).toBeVisible();
  await expect(ui.message).toBeDisabled();
  await expect(ui.encrypt).toBeDisabled();
  await expect(ui.decrypt).toBeDisabled();
  await expect(ui.test).toBeEnabled();
  await expect(ui.result).toHaveText('Results will appear here...');
  await ui.key.fill('   ');
  await expect(ui.message).toBeDisabled();
  await expect(ui.encrypt).toBeDisabled();
  await expect(ui.decrypt).toBeDisabled();
});

test('valid key enables the message and both actions', async ({ page }) => {
  const ui = controls(page);
  await ui.key.fill(key);
  await expect(ui.message).toBeEnabled();
  await expect(ui.encrypt).toBeEnabled();
  await expect(ui.decrypt).toBeEnabled();
  await expect(ui.message).toHaveAttribute('placeholder', 'Enter text to encrypt or decrypt...');
});

test('encrypt and decrypt a known vector through the interface', async ({ page }) => {
  const ui = controls(page);
  await ui.key.fill(key);
  await ui.message.fill(plaintext.toLowerCase());
  await ui.encrypt.click();
  await expect(ui.result).toHaveText(ciphertext);
  await ui.message.fill(ciphertext);
  await ui.decrypt.click();
  await expect(ui.result).toHaveText(plaintext);
});

test('changing and clearing the key reset the message and result', async ({ page }) => {
  const ui = controls(page);
  await ui.key.fill(key);
  await ui.message.fill(plaintext);
  await ui.encrypt.click();
  await expect(ui.result).toHaveText(ciphertext);
  await ui.key.fill('other-key');
  await expect(ui.message).toHaveValue('');
  await expect(ui.result).toHaveText('Results will appear here...');
  await expect(ui.message).toBeEnabled();
  await ui.key.clear();
  await expect(ui.message).toBeDisabled();
  await expect(ui.encrypt).toBeDisabled();
  await expect(ui.decrypt).toBeDisabled();
  await expect(ui.message).toHaveAttribute('placeholder', 'Enter a key first');
});

test('repeated operations are deterministic and a different starting state changes the result', async ({ page }) => {
  const ui = controls(page);
  await ui.key.fill(key);
  await ui.message.fill(plaintext);
  await ui.encrypt.click();
  await expect(ui.result).toHaveText(ciphertext);
  await ui.encrypt.click();
  await expect(ui.result).toHaveText(ciphertext);
  await ui.key.fill('other-key');
  await ui.message.fill(plaintext);
  await ui.encrypt.click();
  await expect(ui.result).not.toHaveText(ciphertext);
  const otherCipher = await ui.result.innerText();
  await ui.message.fill(otherCipher);
  await ui.decrypt.click();
  await expect(ui.result).toHaveText(plaintext);
});

test('mixed letters, numbers, punctuation and emoji follow documented rules', async ({ page }) => {
  const ui = controls(page);
  await ui.key.fill(key);
  await ui.message.fill('Hello, Мир! 123 🙂');
  await ui.encrypt.click();
  await expect(ui.result).toHaveText('UCFGU, МИР! 123 🙂');
  await ui.message.fill('UCFGU, МИР! 123 🙂');
  await ui.decrypt.click();
  await expect(ui.result).toHaveText('HELLO, МИР! 123 🙂');
});

test('empty message leaves the result placeholder', async ({ page }) => {
  const ui = controls(page);
  await ui.key.fill(key);
  await ui.message.fill(plaintext);
  await ui.encrypt.click();
  await expect(ui.result).toHaveText(ciphertext);
  await ui.message.clear();
  await ui.encrypt.click();
  await expect(ui.result).toHaveText('Results will appear here...');
  await ui.decrypt.click();
  await expect(ui.result).toHaveText('Results will appear here...');
});

test('long multiline messages round-trip without truncation', async ({ page }) => {
  const ui = controls(page);
  const message = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ 123!\n'.repeat(100).trimEnd();
  await ui.key.fill(key);
  await ui.message.fill(message);
  await ui.encrypt.click();
  const encoded = await ui.result.locator('div').textContent();
  expect(encoded).toHaveLength(message.length);
  expect(encoded).not.toBe(message);
  await ui.message.fill(encoded);
  await ui.decrypt.click();
  expect(await ui.result.locator('div').textContent()).toBe(message);
});

test('built-in Test button reports all three checks as passed', async ({ page }) => {
  const ui = controls(page);
  await ui.test.click();
  await expect(ui.result).toContainText('Test 1 (Basic cycle): PASS');
  await expect(ui.result).toContainText('Test 2 (Mixed chars): PASS');
  await expect(ui.result).toContainText('Test 3 (API run): PASS');
  await expect(ui.result).toContainText('ALL TESTS PASSED');
});

test('browser API exposes operations and rejects invalid input', async ({ page }) => {
  const result = await page.evaluate(() => {
    const api = window.EnigmaAPI;
    const errors = [];
    for (const action of [
      () => api.encrypt('A'),
      () => api.decrypt('A'),
      () => api.setKey('   '),
      () => api.run({ key: 'demo-key', text: 'A', mode: 'other' }),
      () => api.run({ key: 'demo-key', text: '', mode: 'encrypt' }),
    ]) {
      try { action(); errors.push('NO ERROR'); } catch (error) { errors.push(error.message); }
    }
    api.setKey('demo-key');
    return { errors, ciphertext: api.encrypt('HELLO WORLD'), plaintext: api.decrypt('UCFGU RFJBW'),
      run: api.run({ key: 'demo-key', text: 'HELLO WORLD', mode: 'encrypt' }) };
  });
  expect(result.errors).toEqual([
    'Key must be set before encryption', 'Key must be set before decryption',
    'Key cannot be empty', "Mode must be 'encrypt' or 'decrypt'",
    'Invalid parameters: key, text, and mode required',
  ]);
  expect(result.ciphertext).toBe(ciphertext);
  expect(result.plaintext).toBe(plaintext);
  expect(result.run).toBe(ciphertext);
});

test('decrypted markup is displayed literally and cannot create HTML elements', async ({ page }) => {
  const ui = controls(page);
  const marker = '<IMG SRC=X ONERROR=ALERT(1)>';
  const encoded = await page.evaluate(({ key, marker }) =>
    window.EnigmaAPI.run({ key, text: marker, mode: 'encrypt' }), { key, marker });
  await ui.key.fill(key);
  await ui.message.fill(encoded);
  await ui.decrypt.click();
  await expect(ui.result).toHaveText(marker);
  await expect(ui.result.locator('img')).toHaveCount(0);
});

test('cipher works with keyboard input and activation', async ({ page }) => {
  const ui = controls(page);
  await ui.key.focus();
  await page.keyboard.type(key);
  await page.keyboard.press('Tab');
  await expect(ui.message).toBeFocused();
  await page.keyboard.type(plaintext);
  await page.keyboard.press('Tab');
  await expect(ui.encrypt).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(ui.result).toHaveText(ciphertext);
});

test('fresh browser context contains no saved key or message', async ({ page, browser }) => {
  const ui = controls(page);
  await ui.key.fill(key);
  await ui.message.fill(plaintext);
  await ui.encrypt.click();
  await expect(ui.result).toHaveText(ciphertext);
  const context = await browser.newContext();
  try {
    const fresh = await context.newPage();
    await fresh.route('https://cdn.tailwindcss.com/**', route =>
      route.fulfill({ contentType: 'application/javascript', body: '' }));
    await fresh.goto('http://127.0.0.1:8765/');
    const clean = controls(fresh);
    await expect(clean.key).toHaveValue('');
    await expect(clean.message).toHaveValue('');
    await expect(clean.message).toBeDisabled();
    await expect(clean.result).toHaveText('Results will appear here...');
    const stored = await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length }));
    expect(stored).toEqual({ local: 0, session: 0 });
  } finally { await context.close(); }
});

test('responsive layout keeps the controls inside the viewport', async ({ page }) => {
  const ui = controls(page);
  // A real CSS check: do not pass merely because the unstyled HTML loaded.
  await expect.poll(() => page.locator('h1').evaluate(el =>
    parseFloat(getComputedStyle(el).fontSize)), { timeout: 15000 }).toBeGreaterThan(30);
  for (const locator of [ui.key, ui.message, ui.encrypt, ui.decrypt, ui.test, ui.result]) {
    await expect(locator).toBeVisible();
    const box = await locator.boundingBox();
    const width = await page.evaluate(() => window.innerWidth);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
  }
  await ui.key.fill(key);
  await ui.message.fill(plaintext);
  await ui.encrypt.click();
  await expect(ui.result).toHaveText(ciphertext);
});

test('public metadata files identify the production URL', async ({ page, request }) => {
  await expect(page).toHaveTitle(/Enigma Machine/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://enigma-machine.onrender.com/');
  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain('https://enigma-machine.onrender.com/sitemap.xml');
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain('<loc>https://enigma-machine.onrender.com/</loc>');
});
