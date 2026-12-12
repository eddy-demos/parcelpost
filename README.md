# parcelpost

A tiny TypeScript shipping-rate calculator. It exists to demo CI pipelines: lint, test and build run as three concurrent jobs.

```sh
npm ci
npm run lint    # eslint
npm test        # node:test, JUnit report in reports/junit.xml
npm run build   # tsc -> dist/
```
