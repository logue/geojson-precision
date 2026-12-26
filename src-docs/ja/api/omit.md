---
description: GeoJSON の座標の値をすべて整数に丸める omit 関数のリファレンスです。
---

# omit

すべての値を整数に丸めます。`parse(geojson, 0, 0)` と同じで、入力は変更しません。画像上のピクセル座標など、単位が小さいデータに使います。

```ts
import { omit } from 'geojson-precision-ts';

omit({ type: 'Point', coordinates: [18.984375, 57.32652122521709] }).coordinates; // [19, 57]
```

## シグネチャ

```ts
omit(geojson);
```

| 引数      | 型                   | 説明                                        |
| --------- | -------------------- | ------------------------------------------- |
| `geojson` | GeoJSON オブジェクト | 丸めるデータ。[渡せる値](./#渡せる値)を参照 |

**戻り値**は `geojson` と同じ型の新しいオブジェクトです。
