import assert from 'node:assert/strict';
import test from 'node:test';
import { countElements, mixGlass } from './markdown-elements.js';

test('counts the elements of a document', () => {
  const elements = countElements('# A\n\n- one\n- [x] two\n1. three\n\n> quote\n\n`code` [a](b) ![c](d)\n');
  assert.deepEqual(
    [elements.headings, elements.lists, elements.tasks, elements.quotes, elements.code, elements.links, elements.images],
    [1, 3, 1, 1, 1, 2, 1],
  );
});

test('signs inside a code block are not Markdown', () => {
  const elements = countElements('```sh\n# comment\n- item\n```\n\n~~~\n> open');
  assert.deepEqual([elements.headings, elements.lists, elements.quotes, elements.code], [0, 0, 0, 2]);
});

test('the shares add up to one, and an empty text gets every colour', () => {
  assert.deepEqual(mixGlass(countElements('')), [0.2, 0.2, 0.2, 0.2, 0.2]);
  const shares = mixGlass(countElements('# A\n- b\n- c\n- d\n- e'));
  assert.ok(Math.abs(shares.reduce((a, b) => a + b) - 1) < 1e-9);
  assert.equal(shares[1], shares[0] * 2);
  assert.equal(shares[2], 0);
});
