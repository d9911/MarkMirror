import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../../', import.meta.url);

test('the service worker caches every file the page loads and nothing that is missing', () => {
  const listed = [...readFileSync(new URL('sw.js', root), 'utf8').matchAll(/^ {2}'\.\/(src\/.+)',$/gm)].map(([, path]) => path);
  const files = readdirSync(new URL('src/', root), { recursive: true })
    .map((path) => `src/${path.replaceAll('\\', '/')}`)
    .filter((path) => statSync(new URL(path, root)).isFile());
  const needed = files.filter((path) => !/\.test\.js$|\/tests\/|LICENSE|\/img\/|\.DS_Store|Icon/.test(path));
  assert.deepEqual(
    needed.filter((path) => !listed.includes(path)),
    [],
  );
  assert.deepEqual(
    listed.filter((path) => !files.includes(path)),
    [],
  );
});
