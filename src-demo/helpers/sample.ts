import type { FeatureCollection } from 'geojson';

/** Sample data: a point with altitude, a route with close positions, and an area. */
export const sample: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Landmark' },
      geometry: { type: 'Point', coordinates: [-73.98566439, 40.74844237, 18.28712] }
    },
    {
      type: 'Feature',
      properties: { name: 'Route' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-73.98566439, 40.74844237],
          [-73.98561827, 40.74848912],
          [-73.98224715, 40.75318264],
          [-73.97722538, 40.75272651]
        ]
      }
    },
    {
      type: 'Feature',
      properties: { name: 'Area' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-73.98412653, 40.74253718],
            [-73.97731846, 40.74261395],
            [-73.97695172, 40.74648127],
            [-73.98387261, 40.74657489],
            [-73.98412653, 40.74253718]
          ]
        ]
      }
    }
  ]
};
