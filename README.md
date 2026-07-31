# baseconv-cli

A small TypeScript CLI that converts integers between bases 2 and 36. It accepts signed values, groups long output in four-character blocks, and reports invalid digits with a clear error.

```sh
node --experimental-strip-types src/cli.ts 255 --from 10 --to 16
```

The command prints `FF`. Run `node --experimental-strip-types --test tests/*.test.ts` to execute the test suite.
