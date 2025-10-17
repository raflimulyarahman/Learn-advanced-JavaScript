import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('fungsi sum dengan input valid', async (t) => {
  await t.test('mengembalikan hasil penjumlahan ketika kedua input adalah angka positif', () => {
    assert.strictEqual(sum(1, 2), 3);
    assert.strictEqual(sum(5, 5), 10);
    assert.strictEqual(sum(10, 20), 30);
  });
});

test('fungsi sum dengan input invalid', async (t) => {
  await t.test('mengembalikan 0 ketika salah satu input bukan number', () => {
    assert.strictEqual(sum('1', 2), 0);
    assert.strictEqual(sum(1, '2'), 0);
    assert.strictEqual(sum('a', 'b'), 0);
    assert.strictEqual(sum(null, 1), 0);
    assert.strictEqual(sum(1, undefined), 0);
    assert.strictEqual(sum([], {}), 0);
  });
});

test('fungsi sum dengan input negatif', async (t) => {
  await t.test('mengembalikan 0 ketika salah satu input adalah angka negatif', () => {
    assert.strictEqual(sum(-1, 2), 0);
    assert.strictEqual(sum(1, -2), 0);
    assert.strictEqual(sum(-1, -2), 0);
  });
});

test('fungsi sum dengan kasus khusus', async (t) => {
  await t.test('mengembalikan hasil yang benar untuk angka 0', () => {
    assert.strictEqual(sum(0, 0), 0);
    assert.strictEqual(sum(0, 5), 5);
    assert.strictEqual(sum(5, 0), 5);
  });
});
