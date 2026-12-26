# geojson-precision-ts

English | [日本語](README.ja.md)

[![npm version](https://img.shields.io/npm/v/geojson-precision-ts.svg)](https://www.npmjs.com/package/geojson-precision-ts)
[![NPM Downloads](https://img.shields.io/npm/dm/geojson-precision-ts.svg?style=flat)](https://www.npmjs.com/package/geojson-precision-ts)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/geojson-precision-ts/badge)](https://www.jsdelivr.com/package/npm/geojson-precision-ts)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

Remove meaningless precision from GeoJSON. Rounding the coordinates makes files smaller and avoids [claiming more accuracy than the data has](https://gis.stackexchange.com/a/8674/14196).

**[Documentation](https://logue.dev/geojson-precision/)** | **[Playground](https://logue.dev/geojson-precision/playground)**

## Installation

```sh
pnpm add geojson-precision-ts
```

## Usage

```js
import { parse } from 'geojson-precision-ts';

const point = { type: 'Point', coordinates: [18.984375, 57.32652122521709] };

parse(point, 3); // { type: 'Point', coordinates: [18.984, 57.327] }
```

From the command line:

```sh
npx -p geojson-precision-ts geojson-precision -p 4 input.json output.json
```

See the documentation for details:

- [Getting Started](https://logue.dev/geojson-precision/guide/getting-started) — installation, TypeScript, and CDN
- [Choosing a Precision](https://logue.dev/geojson-precision/guide/choosing-precision) — decimal places and distance
- [API](https://logue.dev/geojson-precision/api/) — `parse`, `omit`, and their options
- [Command Line](https://logue.dev/geojson-precision/api/cli)

## Credits

This is a TypeScript port of [geojson-precision](https://github.com/jczaplew/geojson-precision) by [jczaplew](https://github.com/jczaplew), maintained by [Logue](https://github.com/logue). It includes work by:

- [frankrowe](https://github.com/frankrowe) — keeping the original object unchanged
- [andrewharvey](https://github.com/andrewharvey) — skipping geometry types
- [matthewrj](https://github.com/matthewrj) — removing duplicate points

The original was inspired by [wellknown](https://github.com/mapbox/wellknown/pull/18) and [LilJSON](https://github.com/migurski/LilJSON).

## License

[MIT](LICENSE)
