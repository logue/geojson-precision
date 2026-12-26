import type { GeoJsonValue } from '@/types/GeoJsonValue';
import type { Feature, Geometry, Position } from 'geojson';

import { GeojsonPrecisionOption } from '@/types/GeojsonPrecisionOption';

export { Meta } from './types/Meta';

/** Rounding functions and options shared by every geometry in one call. */
type Rounder = {
  position: (position: Position) => Position;
  positions: (positions: Position[]) => Position[];
  options: GeojsonPrecisionOption;
};

function validatePrecision(precision: number, extraPrecision: number): void {
  // `NaN` fails every comparison, so test for the valid range.
  if (!(precision >= 0 && extraPrecision >= 0)) {
    throw new RangeError(
      'geojson-precision: precision and extraPrecision must be positive values.'
    );
  }
  if (extraPrecision > precision) {
    throw new RangeError(
      'geojson-precision: extraPrecision must be lower than or equal to precision.'
    );
  }
}

const isSamePosition = (a: Position, b: Position | undefined): boolean =>
  a.length === b?.length && a.every((value, index) => value === b[index]);

function createRounder(
  precision: number,
  extraPrecision: number,
  options: GeojsonPrecisionOption
): Rounder {
  const position = (source: Position): Position =>
    source.map((value, index) => Number(value.toFixed(index < 2 ? precision : extraPrecision)));

  const positions = (source: Position[]): Position[] => {
    const rounded = source.map(item => position(item));
    return options.removeDuplicates
      ? rounded.filter((item, index) => !isSamePosition(item, rounded[index - 1]))
      : rounded;
  };

  return { position, positions, options };
}

function roundGeometry(geometry: Geometry, rounder: Rounder): Geometry {
  const { position, positions, options } = rounder;

  switch (geometry.type) {
    case 'Point':
      return options.ignorePoint
        ? geometry
        : { ...geometry, coordinates: position(geometry.coordinates) };
    case 'MultiPoint':
      return options.ignorePoint
        ? geometry
        : { ...geometry, coordinates: positions(geometry.coordinates) };
    case 'LineString':
      return options.ignoreLineString
        ? geometry
        : { ...geometry, coordinates: positions(geometry.coordinates) };
    case 'MultiLineString':
      return options.ignoreLineString
        ? geometry
        : { ...geometry, coordinates: geometry.coordinates.map(line => positions(line)) };
    case 'Polygon':
      return options.ignorePolygon
        ? geometry
        : { ...geometry, coordinates: geometry.coordinates.map(ring => positions(ring)) };
    case 'MultiPolygon':
      return options.ignorePolygon
        ? geometry
        : {
            ...geometry,
            coordinates: geometry.coordinates.map(polygon => polygon.map(ring => positions(ring)))
          };
    case 'GeometryCollection':
      return {
        ...geometry,
        geometries: geometry.geometries.map(item => roundGeometry(item, rounder))
      };
    default:
      throw new TypeError(
        `geojson-precision: Unknown GeoJSON type "${String((geometry as { type: unknown }).type)}".`
      );
  }
}

const roundFeature = (
  feature: Feature<Geometry | null>,
  rounder: Rounder
): Feature<Geometry | null> => ({
  ...feature,
  // RFC 7946 allows `geometry: null` for features without a location.
  geometry: feature.geometry === null ? feature.geometry : roundGeometry(feature.geometry, rounder)
});

function roundGeoJson(geojson: GeoJsonValue, rounder: Rounder): GeoJsonValue {
  switch (geojson.type) {
    case 'Feature':
      return roundFeature(geojson, rounder);
    case 'FeatureCollection':
      return {
        ...geojson,
        features: geojson.features.map(feature => roundFeature(feature, rounder))
      };
    default:
      return roundGeometry(geojson, rounder);
  }
}

/**
 * Round the coordinates of GeoJSON. The input is not modified.
 *
 * @param geojson - Target GeoJSON
 * @param precision - Decimal places to keep for X and Y
 * @param extraPrecision - Decimal places to keep for Z and later values.
 *   Must not be greater than `precision`.
 * @param options - Options. See {@link GeojsonPrecisionOption}
 * @returns A new GeoJSON object with the same type as the input
 */
function parse<T extends GeoJsonValue>(
  geojson: T,
  precision = 6,
  extraPrecision = 2,
  options: Partial<GeojsonPrecisionOption> = {}
): T {
  validatePrecision(precision, extraPrecision);

  const rounder = createRounder(precision, extraPrecision, {
    ...GeojsonPrecisionOption,
    ...options
  });
  return roundGeoJson(geojson, rounder) as T;
}

/**
 * Round the coordinates of GeoJSON to integers. The input is not modified.
 *
 * @param geojson - Target GeoJSON
 * @returns A new GeoJSON object with the same type as the input
 */
function omit<T extends GeoJsonValue>(geojson: T): T {
  return parse(geojson, 0, 0);
}

export default parse;
export { omit, parse };

export { type GeoJsonValue } from '@/types/GeoJsonValue';
export { type GeojsonPrecisionOption } from '@/types/GeojsonPrecisionOption';
