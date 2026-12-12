# Amer Karim · Domain and Range

What may go into a function and what may come out of it, for seven standard functions, with the check done rather than quoted. In Arabic.

**Live:** https://amerkarim996.github.io/Amer-Karim-Domain-and-Range/

## What it does

1. **A value and its output.** Pick a function, type a value, and the page says whether it is in the domain, gives `f(x)` if it is, and says whether that output sits inside the range.
2. **Is this output possible?** The other direction, which is where the range stops being a memorised phrase: is there any `x` at all that gives `y = 0` from `eˣ`? No, and the page says so.
3. **The seven functions.** `x²`, `√x`, `1/x`, `1/(x − 2)`, `√(x − 3)`, `ln x` and `eˣ`, each with its domain and range written out.

A value outside the domain is refused with an Arabic message rather than being fed to the function and coming back as `NaN`.

## The library

`lib.js` is a UMD module: the page loads it with a `<script>` tag and the tests import the same file.

```js
DomainRange.check('square', -3)        // in the domain, value 9, inside the range
DomainRange.check('recip', 0)          // not in the domain
DomainRange.evaluate('rootShift', 4)   // 1
DomainRange.outputAllowed('exp', 0)    // false, because the range is y > 0
DomainRange.table()                    // all seven with both sets
```

## Tests

```bash
npm test
```

Eleven tests with the built-in `node:test` runner: `x²` taking every number and never giving a negative, the square root refusing a negative, `1/x` refusing zero, `1/(x − 2)` refusing two, the shifted root starting at three, the logarithm refusing zero, the exponential never reaching zero, the seven-row table, five refusals with their Arabic messages, the library in a bare `vm` context, and the page loading that same library without its own functions.

CI runs the suite on Node 18, 20 and 22 on every push.

MIT © Amer Karim
