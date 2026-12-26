---
description: What geojson-precision-ts does, which GeoJSON types it supports, and what it leaves unchanged.
---

# Introduction

**geojson-precision-ts** rounds the coordinates of a [GeoJSON](https://datatracker.ietf.org/doc/html/rfc7946) object. Coordinates with 7 or more decimal places usually claim more accuracy than the data has, and they make files larger.

It is a TypeScript port of [geojson-precision](https://github.com/jczaplew/geojson-precision) by John J Czaplewski.

## Supported types

| Type                            | What is rounded                                                |
| ------------------------------- | -------------------------------------------------------------- |
| `Point`, `MultiPoint`           | Every position                                                 |
| `LineString`, `MultiLineString` | Every position                                                 |
| `Polygon`, `MultiPolygon`       | Every position, including holes                                |
| `GeometryCollection`            | Every geometry in `geometries`                                 |
| `Feature`                       | Its `geometry`. A feature with `geometry: null` stays the same |
| `FeatureCollection`             | Every feature in `features`                                    |

`bbox`, `properties`, and `id` are not changed.

## Next steps

- [Getting Started](./getting-started) — install the package and round your first point.
- [Choosing a Precision](./choosing-precision) — how decimal places relate to distance.
- [Playground](../playground) — try the live demo.
