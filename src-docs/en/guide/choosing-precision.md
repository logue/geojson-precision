---
description: How the number of decimal places relates to distance on the ground, and how rounding affects shapes.
---

# Choosing a Precision

## Decimal places and distance

For longitude and latitude in degrees, each decimal place corresponds to this distance at the equator:

| Decimal places | Degrees    | Distance |
| -------------- | ---------- | -------- |
| 0              | 1          | 111 km   |
| 1              | 0.1        | 11.1 km  |
| 2              | 0.01       | 1.11 km  |
| 3              | 0.001      | 111 m    |
| 4              | 0.0001     | 11.1 m   |
| 5              | 0.00001    | 1.11 m   |
| 6              | 0.000001   | 11.1 cm  |
| 7              | 0.0000001  | 1.11 cm  |
| 8              | 0.00000001 | 1.11 mm  |

Rounding moves a position by up to half of this distance on each axis. The default of 6 places is enough for most web maps.

## Effect on shapes

Neighboring positions can become equal after rounding. By default, consecutive duplicates are removed.

:::warning Small shapes can collapse
If a shape is smaller than the rounding step, too few positions may remain for a valid line or polygon. Use a higher precision, or set `removeDuplicates: false` to keep the number of positions.
:::
