/** Carbon form controls used by the demo. */
export interface ValueElement extends HTMLElement {
  value: string;
}
export interface ToggleElement extends HTMLElement {
  toggled: boolean;
}
export interface DisableableElement extends HTMLElement {
  disabled: boolean;
}
export interface NotificationElement extends HTMLElement {
  open: boolean;
  subtitle: string;
}

/** Gets an element that must exist in `index.html`. */
// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-parameters -- names the element type.
export function query<T extends Element = HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Required demo element "${selector}" was not found.`);
  }
  return element;
}

/** Reads a number field. An empty field is `NaN`, not `0`. */
export const readNumber = (element: ValueElement): number =>
  element.value.trim() === '' ? NaN : Number(element.value);

/** Shows or clears the error message of a panel. */
export function setError(element: NotificationElement, error?: unknown): void {
  element.subtitle = error instanceof Error ? error.message : '';
  element.open = error !== undefined;
}
