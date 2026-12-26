---
description: geojson-precision-ts の概要、対応する GeoJSON の型、変更されない項目について説明します。
---

# はじめに

**geojson-precision-ts** は、[GeoJSON](https://datatracker.ietf.org/doc/html/rfc7946) の座標を丸めるライブラリです。小数点以下が 7 桁以上ある座標は、多くの場合、データの実際の精度よりも細かく、ファイルを大きくしています。

John J Czaplewski 氏の [geojson-precision](https://github.com/jczaplew/geojson-precision) を TypeScript に移植したものです。

## 対応する型

| 型                              | 丸める対象                                        |
| ------------------------------- | ------------------------------------------------- |
| `Point`、`MultiPoint`           | すべての座標                                      |
| `LineString`、`MultiLineString` | すべての座標                                      |
| `Polygon`、`MultiPolygon`       | 穴を含むすべての座標                              |
| `GeometryCollection`            | `geometries` のすべてのジオメトリ                 |
| `Feature`                       | `geometry`。`geometry: null` の場合は変更しません |
| `FeatureCollection`             | `features` のすべての Feature                     |

`bbox`、`properties`、`id` は変更しません。

## 次のステップ

- [はじめかた](./getting-started) — パッケージをインストールして最初の点を丸めます。
- [精度の選び方](./choosing-precision) — 小数桁数と距離の関係を説明します。
- [Playground](../playground) — ブラウザで動作を試せます。
