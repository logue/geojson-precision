---
description: GeoJSON のすべての座標を指定した小数桁数に丸める parse 関数のリファレンスです。
---

# parse

GeoJSON オブジェクトのすべての座標を丸めます。デフォルトエクスポートでもあります。

```ts
import { parse } from 'geojson-precision-ts';

import type { Point } from 'geojson';

const point: Point = { type: 'Point', coordinates: [18.984375, 57.32652122521709, 123.456789] };

parse(point).coordinates; // [18.984375, 57.326521, 123.46]
parse(point, 3, 1).coordinates; // [18.984, 57.327, 123.5]
```

## シグネチャ

```ts
parse(geojson, precision?, extraPrecision?, options?)
```

| 引数             | 型                                | 既定値 | 説明                                                            |
| ---------------- | --------------------------------- | ------ | --------------------------------------------------------------- |
| `geojson`        | GeoJSON オブジェクト              | —      | 丸めるデータ。書き換えられません。[渡せる値](./#渡せる値)を参照 |
| `precision`      | `number`                          | `6`    | X と Y の小数桁数                                               |
| `extraPrecision` | `number`                          | `2`    | Z 以降の値の小数桁数。`precision` より大きい値は指定できません  |
| `options`        | `Partial<GeojsonPrecisionOption>` | `{}`   | 下記を参照                                                      |

**戻り値**は `geojson` と同じ型の新しいオブジェクトです。`properties` など丸めの対象でない部分は、入力と共有されます。

:::tip 精度を 2 未満にする場合
`extraPrecision` の既定値は `2` なので、`parse(geojson, 1)` はエラーになります。`parse(geojson, 1, 1)` のように両方を指定してください。
:::

## オプション

| オプション         | 型        | 既定値  | 説明                                           |
| ------------------ | --------- | ------- | ---------------------------------------------- |
| `ignorePoint`      | `boolean` | `false` | `Point` と `MultiPoint` を変更しない           |
| `ignoreLineString` | `boolean` | `false` | `LineString` と `MultiLineString` を変更しない |
| `ignorePolygon`    | `boolean` | `false` | `Polygon` と `MultiPolygon` を変更しない       |
| `removeDuplicates` | `boolean` | `true`  | 丸めた後に同じになった連続する座標を削除する   |

## エラー

| エラー       | 条件                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------- |
| `TypeError`  | `geojson` が `null` または `undefined` である。または未対応の `type` を含んでいる           |
| `RangeError` | 精度が負の値、`NaN`、または 100 を超える。または `extraPrecision` が `precision` より大きい |
