import { roundedRoute, route } from './demos/roundToIntegers';
import { query, type ValueElement } from './helpers/dom';
import { stringify } from './helpers/geojson';
import { createPreviewMap } from './helpers/map';

/** "Integers" tab: the result of `omit()`. */
export function setupIntegerPanel(): void {
  createPreviewMap(query('#integer-map')).render(route, roundedRoute, true);
  query<ValueElement>('#integer-input').value = stringify(route);
  query<ValueElement>('#integer-output').value = stringify(roundedRoute);
}
