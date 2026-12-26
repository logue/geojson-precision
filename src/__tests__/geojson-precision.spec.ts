import { describe, expect, it } from 'rstack/test';

import { GeoJSONSchema } from 'zod-geojson';

import parseDefault, { Meta, omit, parse } from '../index';

import * as samples from './testGeometry';

import type { GeoJsonValue } from '../index';
import type { LineString, Point } from 'geojson';

/** Freezes nested objects, so that any write to the input throws. */
const deepFreeze = <T>(value: T): T => {
  if (typeof value === 'object' && value !== null) {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
};

/** Every number stored in a `coordinates` member. */
const collectNumbers = (value: unknown): number[] => {
  if (typeof value === 'number') return [value];
  return typeof value === 'object' && value !== null
    ? Object.values(value).flatMap(child => collectNumbers(child))
    : [];
};

const validSamples: [string, GeoJsonValue][] = [
  ['Point', samples.point],
  ['3D Point', samples.point3D],
  ['MultiPoint', samples.multiPoint],
  ['LineString', samples.lineString],
  ['MultiLineString', samples.multiLineString],
  ['Polygon', samples.polygon],
  ['Polygon with a hole', samples.holyPolygon],
  ['MultiPolygon', samples.multiPoly],
  ['GeometryCollection', samples.geometryCollection],
  ['Feature<Point>', samples.featurePoint],
  ['Feature<LineString>', samples.featureLineString],
  ['FeatureCollection', samples.featureCollection]
];

describe('parse', () => {
  describe.each(validSamples)('%s', (_name, geojson) => {
    it('returns valid GeoJSON rounded to the precision', () => {
      const parsed = parse(geojson, 3);

      expect(GeoJSONSchema.safeParse(parsed).success).toBe(true);
      expect(parsed.type).toBe(geojson.type);
      for (const value of collectNumbers(parsed)) {
        expect(value).toBe(Number(value.toFixed(3)));
      }
    });

    it('does not modify the input', () => {
      const input = deepFreeze(structuredClone(geojson));

      expect(() => parse(input, 3)).not.toThrow();
      expect(input).toEqual(geojson);
    });
  });

  // Not in `validSamples`: RFC 7946 allows it, but zod-geojson does not.
  it('keeps a feature without geometry', () => {
    expect(parse(samples.featureWithoutGeometry, 3)).toEqual(samples.featureWithoutGeometry);
  });

  it('is the default export', () => {
    expect(parseDefault).toBe(parse);
  });

  it('rounds X and Y to 6 places and Z to 2 places by default', () => {
    expect(parse(samples.point3D).coordinates).toEqual([18.984375, 57.326521, 123.46]);
  });

  it('rounds Z with extraPrecision', () => {
    expect(parse(samples.point3D, 2, 0).coordinates).toEqual([18.98, 57.33, 123]);
  });

  it('keeps members other than the coordinates', () => {
    const feature = { ...samples.featurePoint, id: 'a', properties: { name: 'b' } };

    expect(parse(feature, 1, 1)).toEqual({
      ...feature,
      geometry: { type: 'Point', coordinates: [19, 57.3] }
    });
  });

  it('rounds geometries inside nested collections', () => {
    const point: Point = { type: 'Point', coordinates: [1.26, 2.34] };

    expect(
      parse(
        {
          type: 'GeometryCollection',
          geometries: [{ type: 'GeometryCollection', geometries: [point] }]
        },
        1,
        1
      )
    ).toEqual({
      type: 'GeometryCollection',
      geometries: [
        {
          type: 'GeometryCollection',
          geometries: [{ type: 'Point', coordinates: [1.3, 2.3] }]
        }
      ]
    });
  });

  describe('removeDuplicates', () => {
    const line: LineString = {
      type: 'LineString',
      coordinates: [
        [1.111, 2.222],
        [1.112, 2.221],
        [3.333, 4.444],
        [1.111, 2.222]
      ]
    };

    it('removes only consecutive duplicates by default', () => {
      expect(parse(line, 2).coordinates).toEqual([
        [1.11, 2.22],
        [3.33, 4.44],
        [1.11, 2.22]
      ]);
    });

    it('keeps duplicates when disabled', () => {
      expect(parse(line, 2, 2, { removeDuplicates: false }).coordinates).toHaveLength(4);
    });

    it('keeps positions that differ only in Z', () => {
      const coordinates = [
        [1, 2, 3],
        [1, 2, 4],
        [1, 2]
      ];

      expect(parse({ type: 'LineString', coordinates }).coordinates).toEqual(coordinates);
    });
  });

  it.each([
    ['ignorePoint', samples.point],
    ['ignorePoint', samples.multiPoint],
    ['ignoreLineString', samples.lineString],
    ['ignoreLineString', samples.multiLineString],
    ['ignorePolygon', samples.polygon],
    ['ignorePolygon', samples.multiPoly]
  ] as const)('%s leaves the geometry unchanged', (option, geometry) => {
    expect(parse(geometry, 0, 0, { [option]: true })).toEqual(geometry);
  });

  it.each([
    // eslint-disable-next-line unicorn/no-null -- tests an invalid input.
    ['null', null],
    ['undefined', undefined],
    ['an empty array', []],
    ['an object without a type', { aKey: 'aValue' }],
    ['an unknown type', { type: 'Circle', coordinates: [0, 0] }],
    [
      'an unknown geometry type',
      { type: 'Feature', properties: {}, geometry: { type: 'Circle', coordinates: [0, 0] } }
    ]
  ])('throws a TypeError for %s', (_name, input) => {
    expect(() => parse(input as unknown as GeoJsonValue, 5)).toThrow(TypeError);
  });

  it.each([
    [1, 0],
    [3, 1],
    [2, 2],
    [0, 0]
  ])('accepts precision %d and extraPrecision %d', (precision, extraPrecision) => {
    expect(() => parse(samples.point, precision, extraPrecision)).not.toThrow();
  });

  it.each([
    [-1, undefined],
    [6, -1],
    [-6, -1],
    [NaN, 0],
    [6, NaN],
    [1, 2],
    // The default extraPrecision is 2.
    [0, undefined]
  ])('throws a RangeError for precision %s and extraPrecision %s', (precision, extraPrecision) => {
    expect(() => parse(samples.point, precision, extraPrecision)).toThrow(RangeError);
  });
});

describe('omit', () => {
  it('rounds coordinates to integers', () => {
    expect(omit(samples.point)).toEqual({ type: 'Point', coordinates: [19, 57] });
  });
});

describe('Meta', () => {
  it('has the version and the build date', () => {
    expect(Meta.version).toMatch(/^\d+\.\d+\.\d+/);
    expect(Number.isNaN(Date.parse(Meta.date))).toBe(false);
  });
});
