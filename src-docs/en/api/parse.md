---
description: Reference for parse, which rounds every position in a GeoJSON object to the given decimal places.
---

# parse

Rounds every position in a GeoJSON object. It is also the default export.

```ts
import { parse } from 'geojson-precision-ts';

import type { Point } from 'geojson';

const point: Point = { type: 'Point', coordinates: [18.984375, 57.32652122521709, 123.456789] };

parse(point).coordinates; // [18.984375, 57.326521, 123.46]
parse(point, 3, 1).coordinates; // [18.984, 57.327, 123.5]
```

## Signature

```ts
parse(geojson, precision?, extraPrecision?, options?)
```

| Parameter        | Type                              | Default | Description                                                                       |
| ---------------- | --------------------------------- | ------- | --------------------------------------------------------------------------------- |
| `geojson`        | GeoJSON object                    | —       | The data to round. It is not modified. See [Accepted values](./#accepted-values). |
| `precision`      | `number`                          | `6`     | Decimal places of X and Y.                                                        |
| `extraPrecision` | `number`                          | `2`     | Decimal places of Z and later values. Must not be greater than `precision`.       |
| `options`        | `Partial<GeojsonPrecisionOption>` | `{}`    | See below.                                                                        |

**Returns** a new object with the same type as `geojson`. Parts that are not rounded, such as `properties`, are shared with the input.

:::tip Precision below 2
`extraPrecision` defaults to `2`, so `parse(geojson, 1)` throws an error. Specify both values: `parse(geojson, 1, 1)`.
:::

## Options

| Option             | Type      | Default | Description                                                 |
| ------------------ | --------- | ------- | ----------------------------------------------------------- |
| `ignorePoint`      | `boolean` | `false` | Leave `Point` and `MultiPoint` unchanged.                   |
| `ignoreLineString` | `boolean` | `false` | Leave `LineString` and `MultiLineString` unchanged.         |
| `ignorePolygon`    | `boolean` | `false` | Leave `Polygon` and `MultiPolygon` unchanged.               |
| `removeDuplicates` | `boolean` | `true`  | Remove consecutive positions that are equal after rounding. |

## Errors

| Error        | Condition                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------- |
| `TypeError`  | `geojson` is `null` or `undefined`, or contains an unsupported `type`.                        |
| `RangeError` | A precision is negative, `NaN`, or over 100, or `extraPrecision` is greater than `precision`. |
