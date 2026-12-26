import { roundPrecision } from './demos/roundPrecision';
import {
  type DisableableElement,
  type NotificationElement,
  query,
  readNumber,
  setError,
  type ToggleElement,
  type ValueElement
} from './helpers/dom';
import { parse, stringify } from './helpers/geojson';
import { createPreviewMap } from './helpers/map';
import { sample } from './helpers/sample';

import type { GeoJSON } from 'geojson';

/** Size of the GeoJSON when written without whitespace. */
const byteLength = (value: GeoJSON): string =>
  new TextEncoder().encode(JSON.stringify(value)).length.toLocaleString('en');

/** "Precision" tab: edit or open GeoJSON, then copy or download the result. */
export function setupPrecisionPanel(): void {
  const precisionInput = query<ValueElement>('#precision-xy');
  const extraInput = query<ValueElement>('#precision-extra');
  const removeDuplicates = query<ToggleElement>('#precision-duplicates');
  const ignorePoint = query<ToggleElement>('#precision-ignore-point');
  const ignoreLineString = query<ToggleElement>('#precision-ignore-line');
  const ignorePolygon = query<ToggleElement>('#precision-ignore-polygon');
  const input = query<ValueElement>('#precision-input');
  const output = query<ValueElement>('#precision-output');
  const map = createPreviewMap(query('#precision-map'));
  const errorMessage = query<NotificationElement>('#precision-error');
  const fileInput = query<HTMLInputElement>('#precision-file');
  const copyButton = query<DisableableElement>('#precision-copy');
  const downloadButton = query<DisableableElement>('#precision-download');
  const status = query('#precision-status');
  const size = query('#precision-size');

  /** Input shown on the map. The view follows the data only when the input changes. */
  let shownInput: string | undefined;

  const update = (): void => {
    status.textContent = '';
    try {
      const source = parse(input.value);
      const result = roundPrecision(source, readNumber(precisionInput), readNumber(extraInput), {
        removeDuplicates: removeDuplicates.toggled,
        ignorePoint: ignorePoint.toggled,
        ignoreLineString: ignoreLineString.toggled,
        ignorePolygon: ignorePolygon.toggled
      });
      map.render(source, result, input.value !== shownInput);
      shownInput = input.value;
      output.value = stringify(result);
      size.textContent = `Without whitespace: ${byteLength(source)} → ${byteLength(result)} bytes`;
      setError(errorMessage);
    } catch (error) {
      map.clear();
      shownInput = undefined;
      output.value = '';
      size.textContent = '';
      setError(errorMessage, error);
    }
    copyButton.disabled = output.value === '';
    downloadButton.disabled = output.value === '';
  };

  const openFile = async (): Promise<void> => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      input.value = await file.text();
      update();
    } catch (error) {
      setError(errorMessage, error);
    } finally {
      // Allow the same file to be selected again.
      fileInput.value = '';
    }
  };

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = 'Copied.';
    } catch (error) {
      setError(errorMessage, error);
    }
  };

  const download = (): void => {
    const url = URL.createObjectURL(new Blob([output.value], { type: 'application/geo+json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rounded.geojson';
    link.click();
    URL.revokeObjectURL(url);
  };

  for (const field of [precisionInput, extraInput]) {
    field.addEventListener('cds-number-input', update);
  }
  for (const toggle of [removeDuplicates, ignorePoint, ignoreLineString, ignorePolygon]) {
    toggle.addEventListener('cds-toggle-changed', update);
  }
  // Dispatched by `<code-mirror>` when the document changes.
  input.addEventListener('update:model-value', update);
  fileInput.addEventListener('change', () => void openFile());
  copyButton.addEventListener('click', () => void copy());
  downloadButton.addEventListener('click', download);
  query('#precision-open').addEventListener('click', () => {
    fileInput.click();
  });
  query('#precision-reset').addEventListener('click', () => {
    input.value = stringify(sample);
    update();
  });

  input.value = stringify(sample);
  update();
}
