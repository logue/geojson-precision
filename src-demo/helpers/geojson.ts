import type { GeoJSON } from 'geojson';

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
