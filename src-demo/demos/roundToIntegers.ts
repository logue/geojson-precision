import type { Polygon } from 'geojson';

import { omit } from 'geojson-precision-ts';

/** An area on an image, in pixels. */
export const area: Polygon = {
  type: 'Polygon',
  coordinates: [
    [
      [2.35, 1.62],
      [17.81, 3.27],
      [14.46, 11.74],
      [5.58, 9.41],
      [2.35, 1.62]
    ]
  ]
};

export const roundedArea = omit(area);
