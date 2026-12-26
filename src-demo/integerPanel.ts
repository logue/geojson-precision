import { area, roundedArea } from './demos/roundToIntegers';
import { query, type ValueElement } from './helpers/dom';
import { stringify } from './helpers/geojson';
import { renderPreview } from './helpers/preview';

/** "Integers" tab: the result of `omit()`. */
export function setupIntegerPanel(): void {
  renderPreview(query<SVGSVGElement>('#integer-preview'), area, roundedArea);
  query<ValueElement>('#integer-input').value = stringify(area);
  query<ValueElement>('#integer-output').value = stringify(roundedArea);
}
