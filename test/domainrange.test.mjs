import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import D from '../lib.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const libSource = readFileSync(path.join(root, 'lib.js'), 'utf8');
const pageSource = readFileSync(path.join(root, 'index.html'), 'utf8');

const near = (got, want, tol) => Math.abs(got - want) <= tol;

test('x squared takes every number and never gives a negative', () => {
  const r = D.check('square', -3);
  assert.equal(r.inDomain, true);
  assert.equal(r.value, 9);
  assert.equal(r.inRange, true);
  assert.equal(D.outputAllowed('square', -1).allowed, false);
});

test('the square root refuses a negative and returns the root of a square', () => {
  assert.equal(D.check('root', -4).inDomain, false);
  assert.equal(D.evaluate('root', 9), 3);
});

test('one over x refuses zero and inverts the rest', () => {
  assert.equal(D.check('recip', 0).inDomain, false);
  assert.equal(D.evaluate('recip', 4), 0.25);
});

test('one over x minus two refuses two and gives one at three', () => {
  assert.equal(D.check('shifted', 2).inDomain, false);
  assert.equal(D.evaluate('shifted', 3), 1);
});

test('the shifted root starts at three', () => {
  assert.equal(D.check('rootShift', 2.5).inDomain, false);
  assert.equal(D.evaluate('rootShift', 4), 1);
});

test('the logarithm refuses zero and gives zero at one', () => {
  assert.equal(D.check('log', 0).inDomain, false);
  assert.equal(D.evaluate('log', 1), 0);
  assert.ok(near(D.evaluate('log', Math.E), 1, 1e-12));
});

test('the exponential never gives zero or a negative', () => {
  assert.equal(D.evaluate('exp', 0), 1);
  assert.equal(D.outputAllowed('exp', 0).allowed, false);
  assert.equal(D.outputAllowed('exp', -2).allowed, false);
  assert.equal(D.outputAllowed('exp', 0.5).allowed, true);
});

test('the table carries all seven functions with both sets', () => {
  const rows = D.table();
  assert.equal(rows.length, D.list.length);
  assert.equal(rows.length, 7);
  rows.forEach((row) => {
    assert.ok(row.domainText.length > 0, row.key);
    assert.ok(row.rangeText.length > 0, row.key);
  });
});

test('every refusal carries its Arabic message', () => {
  assert.throws(() => D.evaluate('root', -1), /القيمة دي بره المجال/);
  assert.throws(() => D.evaluate('log', 0), /القيمة دي بره المجال/);
  assert.throws(() => D.evaluate('square', 'x'), /القيمة لازم تكون رقم/);
  assert.throws(() => D.byKey('nope'), /الدالة غير معروفة/);
  assert.throws(() => D.outputAllowed('exp', 'y'), /القيمة لازم تكون رقم/);
});

test('the library works in a bare context with no module object', () => {
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(libSource, sandbox);
  assert.ok(sandbox.DomainRange);
  assert.equal(sandbox.DomainRange.evaluate('square', 5), 25);
});

test('the page loads the same library the tests run', () => {
  const tags = pageSource.match(/<script src="lib\.js[^"]*"><\/script>/g) || [];
  assert.equal(tags.length, 1);
  assert.ok(pageSource.includes('DomainRange.check'));
  assert.ok(pageSource.includes('DomainRange.outputAllowed'));
  assert.ok(pageSource.includes('DomainRange.table'));
  assert.ok(!/Math\.sqrt/.test(pageSource), 'the page must not carry its own functions');
  assert.ok(/[\u0600-\u06FF]/.test(libSource), 'the messages the page shows are Arabic');
});
