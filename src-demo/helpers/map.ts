import OpenLayersMap from 'ol/Map';
import View from 'ol/View';
import { defaults as defaultControls } from 'ol/control/defaults';
import { containsExtent, createEmpty, type Extent, extend, getHeight, getWidth } from 'ol/extent';
import GeoJSON from 'ol/format/GeoJSON';
import { defaults as defaultInteractions } from 'ol/interaction/defaults';
import LayerGroup from 'ol/layer/Group';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import CircleStyle from 'ol/style/Circle';
import Fill from 'ol/style/Fill';
import Stroke from 'ol/style/Stroke';
import Style from 'ol/style/Style';
import { apply } from 'ol-mapbox-style';

import type { GeoJSON as GeoJsonObject } from 'geojson';

import 'ol/ol.css';

/** Light style with OpenStreetMap data. No API key is needed. See https://openfreemap.org/ */
const STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';

/** The parts of a MapLibre style that are used here. */
type StyleDocument = { glyphs?: string; sprite?: string; layers: { type: string }[] };

/** Loads the base map style without labels and icons, which leaves a blank map. */
async function loadBlankStyle(): Promise<StyleDocument> {
  const response = await fetch(STYLE_URL);
  if (!response.ok) {
    throw new Error(`Could not load the map style (${response.status.toString()}).`);
  }
  const { glyphs: _glyphs, sprite: _sprite, ...style } = (await response.json()) as StyleDocument;
  return { ...style, layers: style.layers.filter(({ type }) => type !== 'symbol') };
}

/** Both maps use the same style, so request it once. */
let blankStyle: Promise<StyleDocument> | undefined;

async function addBaseMap(group: LayerGroup): Promise<void> {
  try {
    blankStyle ??= loadBlankStyle();
    await apply(group, await blankStyle);
  } catch (error) {
    // The data is still drawn, on a plain background.
    console.warn(error);
  }
}

/** The base map is light in both themes, so the colors are fixed. Keep in sync with `styles.scss`. */
function createDataLayer(color: string, fill: string, lineDash?: number[]) {
  const source = new VectorSource();
  const image = new CircleStyle({
    radius: 6,
    fill: new Fill({ color }),
    stroke: new Stroke({ color: '#ffffff', width: 1.5 })
  });
  const style = new Style({
    fill: new Fill({ color: fill }),
    stroke: new Stroke({ color, width: 2.5, lineDash }),
    image
  });
  const layer = new VectorLayer({ source, style });
  return { source, layer };
}

export interface PreviewMap {
  /**
   * Draws the data before and after rounding.
   *
   * @param refit - Always move the view to the data. Otherwise it moves only when the data no
   *   longer suits the last fitted area, so that the user can zoom in and compare settings.
   */
  render: (before: GeoJsonObject, after: GeoJsonObject, refit: boolean) => void;
  clear: () => void;
}

/** Creates a blank OpenStreetMap map that shows GeoJSON before and after rounding. */
export function createPreviewMap(target: HTMLElement): PreviewMap {
  const base = new LayerGroup();
  const before = createDataLayer('#525252', 'rgb(82 82 82 / 12%)', [6, 6]);
  const after = createDataLayer('#0f62fe', 'rgb(15 98 254 / 15%)');
  const view = new View({ center: [0, 0], zoom: 1 });
  const map = new OpenLayersMap({
    target,
    view,
    layers: [base, before.layer, after.layer],
    controls: defaultControls({ attributionOptions: { collapsible: false } }),
    // Do not take over page scrolling until the map has focus.
    interactions: defaultInteractions({ onFocusOnly: true })
  });
  const format = new GeoJSON({ featureProjection: view.getProjection() });

  /** Set while the map has no size, which is the case in a hidden tab. */
  let isFitPending = false;
  /** Data extent and visible extent when the view was last moved to the data. */
  let fitted: { data: Extent; visible: Extent } | undefined;

  const getDataExtent = (): Extent => {
    const extent = createEmpty();
    for (const { source } of [before, after]) {
      const sourceExtent = source.getExtent();
      if (sourceExtent) extend(extent, sourceExtent);
    }
    return extent;
  };

  /** Whether the data left the area of the last fit, or became much smaller than it. */
  const needsFit = (): boolean => {
    if (!fitted) return true;
    const data = getDataExtent();
    const size = Math.max(getWidth(data), getHeight(data));
    const fittedSize = Math.max(getWidth(fitted.data), getHeight(fitted.data));
    return !containsExtent(fitted.visible, data) || size < fittedSize / 4;
  };

  const fit = (): void => {
    const size = map.getSize();
    isFitPending = !size || size.includes(0);
    if (isFitPending) return;

    const data = getDataExtent();
    // Without features, the extent is infinite.
    if (!data.every(value => Number.isFinite(value))) return;
    view.fit(data, { size, padding: [40, 40, 56, 40], maxZoom: 17 });
    fitted = { data, visible: view.calculateExtent(size) };
  };

  map.on('change:size', () => {
    if (isFitPending) fit();
  });
  void addBaseMap(base);

  return {
    render: (beforeData, afterData, refit) => {
      const beforeFeatures = format.readFeatures(beforeData);
      const afterFeatures = format.readFeatures(afterData);
      before.source.clear();
      after.source.clear();
      before.source.addFeatures(beforeFeatures);
      after.source.addFeatures(afterFeatures);

      if (refit || needsFit()) fit();
    },
    clear: () => {
      before.source.clear();
      after.source.clear();
    }
  };
}
