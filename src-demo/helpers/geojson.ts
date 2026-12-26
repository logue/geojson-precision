import type { GeoJSON, Position } from 'geojson';

/** Formats GeoJSON with each position on a single line. */
export const stringify = (value: GeoJSON): string =>
  JSON.stringify(value, undefined, 2).replaceAll(
    // Line breaks inside JSON strings are escaped, so only number arrays match.
    /\[\n\s+(-?\d[^[\]{}"]*?)\n\s+\]/g,
    (_match, numbers: string) => `[${numbers.replaceAll(/\s*\n\s*/g, ' ')}]`
  );

/** Parses the text of the input field. */
export function parse(text: string): GeoJSON {
  const value: unknown = JSON.parse(text);
  if (typeof value !== 'object' || value === null || !('type' in value)) {
    throw new TypeError('Enter a GeoJSON object with a "type" property.');
  }
  // `parse()` of the library reports unsupported types.
  return value as GeoJSON;
}

/** Drawable parts of a GeoJSON object. */
export interface Shapes {
  points: Position[];
  lines: Position[][];
  polygons: Position[][][];
}

/** Collects the drawable parts of a GeoJSON object. */
export function collectShapes(value: GeoJSON): Shapes {
  const shapes: Shapes = { points: [], lines: [], polygons: [] };
  addShapes(value, shapes);
  return shapes;
}

function addShapes(value: GeoJSON, shapes: Shapes): void {
  switch (value.type) {
    case 'Point':
      shapes.points.push(value.coordinates);
      break;
    case 'MultiPoint':
      for (const position of value.coordinates) shapes.points.push(position);
      break;
    case 'LineString':
      shapes.lines.push(value.coordinates);
      break;
    case 'MultiLineString':
      for (const line of value.coordinates) shapes.lines.push(line);
      break;
    case 'Polygon':
      shapes.polygons.push(value.coordinates);
      break;
    case 'MultiPolygon':
      for (const polygon of value.coordinates) shapes.polygons.push(polygon);
      break;
    case 'GeometryCollection':
      for (const geometry of value.geometries) addShapes(geometry, shapes);
      break;
    case 'Feature':
      // The type says non-null, but unlocated features have `geometry: null`.
      if (value.geometry as unknown) addShapes(value.geometry, shapes);
      break;
    case 'FeatureCollection':
      for (const feature of value.features) addShapes(feature, shapes);
      break;
  }
}
