const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadApp() {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const elements = new Map();
  function element() {
    return { value: '', innerHTML: '', textContent: '', handlers: {},
      addEventListener(name, fn) { this.handlers[name] = fn; },
      replaceChildren(...children) { this.children = children; } };
  }
  const document = { getElementById(id) {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  }, createElement: element };
  const window = {};
  vm.runInNewContext(script, { document, window, console: { log() {}, error() {} } });
  return { api: window.EnigmaAPI, elements };
}
test('fixed implementation vector and reciprocal transformation', () => {
  const { api } = loadApp();
  api.setKey('demo-key');
  assert.equal(api.encrypt('HELLO WORLD'), 'UCFGU RFJBW');
  assert.equal(api.decrypt('UCFGU RFJBW'), 'HELLO WORLD');
});
test('mixed text is uppercased; punctuation and digits are not encrypted', () => {
  const { api } = loadApp();
  const ciphertext = api.run({ key: 'demo-key', text: 'Hello, Мир! 123', mode: 'encrypt' });
  assert.equal(ciphertext, 'UCFGU, МИР! 123');
  assert.equal(api.run({ key: 'demo-key', text: ciphertext, mode: 'decrypt' }), 'HELLO, МИР! 123');
});
test('repeated operations reset rotor positions and handle long ASCII text', () => {
  const { api } = loadApp();
  api.setKey('demo-key');
  const message = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ '.repeat(200);
  const cipher = api.encrypt(message);
  assert.equal(api.encrypt(message), cipher);
  assert.equal(api.decrypt(cipher), message);
});
test('blank keys and invalid API modes are rejected', () => {
  const { api } = loadApp();
  assert.throws(() => api.setKey('   '), /Key cannot be empty/);
  assert.throws(() => api.run({ key: 'demo-key', text: 'A', mode: 'other' }), /Mode must be/);
});
test('UI renders results as literal text, not markup', () => {
  const { api, elements } = loadApp();
  elements.get('keyInput').value = 'demo-key';
  elements.get('keyInput').handlers.input();
  elements.get('textInput').value = api.run({ key: 'demo-key', text: '<IMG SRC=X ONERROR=ALERT(1)>', mode: 'encrypt' });
  elements.get('decryptBtn').handlers.click();
  const result = elements.get('resultDisplay').children[0];
  assert.equal(result.textContent, '<IMG SRC=X ONERROR=ALERT(1)>');
});
