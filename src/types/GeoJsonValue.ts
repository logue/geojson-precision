import type { Feature, FeatureCollection, Geometry } from 'geojson';

/**
 * GeoJSON objects accepted by this library.
 *
 * RFC 7946 allows a Feature without a location (`geometry: null`), which the `GeoJSON` type of
 * `@types/geojson` does not include.
 */
export type GeoJsonValue = Geometry | Feature<Geometry | null> | FeatureCollection<Geometry | null>;
