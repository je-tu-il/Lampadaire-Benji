const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const site = join(__dirname, '..');
const html = readFileSync(join(site, 'index.html'), 'utf8');

test('les raccourcis du site rejoignent les sections du lampadaire', () => {
  const targets = [...html.matchAll(/href="#([^"]+)"/g)].map(([, target]) => target);
  assert.ok(targets.length >= 4);
  for (const target of targets) assert.ok(html.includes('id="' + target + '"'), target);
});

test('les ressources principales sont disponibles localement', () => {
  for (const name of ['style.css', 'script.js']) {
    assert.ok(html.includes('./' + name));
    assert.ok(existsSync(join(site, name)));
  }
});
