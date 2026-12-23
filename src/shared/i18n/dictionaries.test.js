import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import en from './en.js';
import es from './es.js';
import ru from './ru.js';

const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join();

test('every language has the same keys and placeholders', () => {
  for (const other of [es, ru]) {
    assert.deepEqual(Object.keys(other), Object.keys(en));
    for (const key of Object.keys(en)) assert.equal(placeholders(other[key]), placeholders(en[key]), key);
  }
});

test('every key used in the page and in the code exists', () => {
  const src = new URL('../../', import.meta.url);
  const code = readdirSync(src, { recursive: true })
    .filter((path) => path.endsWith('.js') && !/vendor|\.test\./.test(path))
    .map((path) => readFileSync(new URL(path.replaceAll('\\', '/'), src), 'utf8'));
  const used = [readFileSync(new URL('../index.html', src), 'utf8'), ...code].flatMap((text) =>
    [...text.matchAll(/(?:data-i18n(?:-[a-z-]+)?="|\bt\(')(\w+)["']/g)].map(([, key]) => key),
  );
  const panel = code.find((text) => text.includes('formatEventType(type) {'));
  used.push(...[...panel.matchAll(/^ {12}\w+: '(\w+)',$/gm)].map(([, key]) => key));
  assert.ok(used.length > 50);
  assert.deepEqual(
    used.filter((key) => !(key in en)),
    [],
  );
});
