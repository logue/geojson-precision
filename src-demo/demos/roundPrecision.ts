import type { GeoJSON } from 'geojson';

import { type GeojsonPrecisionOption, parse } from 'geojson-precision-ts';

/** Rounds every position. The input is not modified. */
export function roundPrecision(
  input: GeoJSON,
  precision: number,
  extraPrecision: number,
  options: Partial<GeojsonPrecisionOption>
): GeoJSON {
  return parse(input, precision, extraPrecision, options);
}
