/*
 * Domain and range: whether a value may go in, what comes out, and whether that output is allowed.
 * Every number on the page comes from this file, and the tests run this file.
 * Amer Karim - MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DomainRange = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function fail(message) {
    throw new Error(message);
  }

  var LIST = [
    {
      key: 'square', label: 'f(x) = x²', text: 'x²',
      domainText: 'كل الأعداد الحقيقية', rangeText: 'y ≥ 0',
      f: function (x) { return x * x; },
      inDomain: function () { return true; },
      inRange: function (y) { return y >= 0; }
    },
    {
      key: 'root', label: 'f(x) = √x', text: '√x',
      domainText: 'x ≥ 0', rangeText: 'y ≥ 0',
      f: function (x) { return Math.sqrt(x); },
      inDomain: function (x) { return x >= 0; },
      inRange: function (y) { return y >= 0; }
    },
    {
      key: 'recip', label: 'f(x) = 1/x', text: '1/x',
      domainText: 'x ≠ 0', rangeText: 'y ≠ 0',
      f: function (x) { return 1 / x; },
      inDomain: function (x) { return Math.abs(x) > 1e-12; },
      inRange: function (y) { return Math.abs(y) > 1e-12; }
    },
    {
      key: 'shifted', label: 'f(x) = 1/(x − 2)', text: '1/(x − 2)',
      domainText: 'x ≠ 2', rangeText: 'y ≠ 0',
      f: function (x) { return 1 / (x - 2); },
      inDomain: function (x) { return Math.abs(x - 2) > 1e-12; },
      inRange: function (y) { return Math.abs(y) > 1e-12; }
    },
    {
      key: 'rootShift', label: 'f(x) = √(x − 3)', text: '√(x − 3)',
      domainText: 'x ≥ 3', rangeText: 'y ≥ 0',
      f: function (x) { return Math.sqrt(x - 3); },
      inDomain: function (x) { return x >= 3; },
      inRange: function (y) { return y >= 0; }
    },
    {
      key: 'log', label: 'f(x) = ln x', text: 'ln x',
      domainText: 'x > 0', rangeText: 'كل الأعداد الحقيقية',
      f: function (x) { return Math.log(x); },
      inDomain: function (x) { return x > 0; },
      inRange: function () { return true; }
    },
    {
      key: 'exp', label: 'f(x) = eˣ', text: 'eˣ',
      domainText: 'كل الأعداد الحقيقية', rangeText: 'y > 0',
      f: function (x) { return Math.exp(x); },
      inDomain: function () { return true; },
      inRange: function (y) { return y > 0; }
    }
  ];

  function byKey(key) {
    for (var i = 0; i < LIST.length; i += 1) {
      if (LIST[i].key === key) return LIST[i];
    }
    fail('الدالة غير معروفة: ' + key);
  }

  // f(x), refusing a value outside the domain instead of returning NaN.
  function evaluate(key, x) {
    var item = byKey(key);
    var v = Number(x);
    if (!isFinite(v)) fail('القيمة لازم تكون رقم');
    if (!item.inDomain(v)) fail('القيمة دي بره المجال: ' + item.domainText);
    return item.f(v);
  }

  // Whether a value is allowed in, and whether an output is allowed out.
  function check(key, x) {
    var item = byKey(key);
    var v = Number(x);
    if (!isFinite(v)) fail('القيمة لازم تكون رقم');
    var allowed = item.inDomain(v);
    if (!allowed) {
      return { inDomain: false, value: null, inRange: null, domainText: item.domainText, rangeText: item.rangeText };
    }
    var y = item.f(v);
    return { inDomain: true, value: y, inRange: item.inRange(y), domainText: item.domainText, rangeText: item.rangeText };
  }

  // Is this output inside the range?
  function outputAllowed(key, y) {
    var item = byKey(key);
    var v = Number(y);
    if (!isFinite(v)) fail('القيمة لازم تكون رقم');
    return { allowed: item.inRange(v), rangeText: item.rangeText };
  }

  function table() {
    return LIST.map(function (item) {
      return { key: item.key, label: item.label, text: item.text, domainText: item.domainText, rangeText: item.rangeText };
    });
  }

  return {
    list: LIST,
    byKey: byKey,
    evaluate: evaluate,
    check: check,
    outputAllowed: outputAllowed,
    table: table
  };
});
