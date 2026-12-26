---
description: Reference for omit, which rounds every value in GeoJSON coordinates to an integer.
---

# omit

Rounds every value to an integer. It is the same as `parse(geojson, 0, 0)`, and it does not modify the input. Use it for data in small units, such as pixel coordinates on an image.

```ts
import { omit } from 'geojson-precision-ts';

omit({ type: 'Point', coordinates: [18.984375, 57.32652122521709] }).coordinates; // [19, 57]
```

## Signature

```ts
omit(geojson);
```

| Parameter | Type           | Description                                                   |
| --------- | -------------- | ------------------------------------------------------------- |
| `geojson` | GeoJSON object | The data to round. See [Accepted values](./#accepted-values). |

**Returns** a new object with the same type as `geojson`.
