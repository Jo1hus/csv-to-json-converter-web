import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  const rows = JSON.parse(run(sample.input));
  assert.equal(rows[1].note, 'First line\nSecond line');
  assert.throws(() => run('a,b\n1'), /mismatch/);
});
