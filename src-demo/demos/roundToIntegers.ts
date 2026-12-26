import type { LineString } from 'geojson';

import { omit } from 'geojson-precision-ts';

/** Tokyo, Nagoya, Osaka, Hiroshima, and Fukuoka. */
export const route: LineString = {
  type: 'LineString',
  coordinates: [
    [139.7671, 35.6812],
    [136.8815, 35.1709],
    [135.4959, 34.7025],
    [132.4757, 34.3977],
    [130.4207, 33.5902]
  ]
};

export const roundedRoute = omit(route);
