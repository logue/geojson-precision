/** Options for `parse()` */
export type GeojsonPrecisionOption = {
  /** Leave Point and MultiPoint unchanged */
  ignorePoint: boolean;
  /** Leave LineString and MultiLineString unchanged */
  ignoreLineString: boolean;
  /** Leave Polygon and MultiPolygon unchanged */
  ignorePolygon: boolean;
  /** Remove consecutive duplicate positions after rounding */
  removeDuplicates: boolean;
};

/** Default option values */
export const GeojsonPrecisionOption: GeojsonPrecisionOption = {
  ignorePoint: false,
  ignoreLineString: false,
  ignorePolygon: false,
  removeDuplicates: true
};
