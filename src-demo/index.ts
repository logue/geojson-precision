/** Demo Code */
// Carbon Web Components used by the demo.
import '@carbon/web-components/es/components/button/index.js';
import '@carbon/web-components/es/components/code-snippet/index.js';
import '@carbon/web-components/es/components/link/index.js';
import '@carbon/web-components/es/components/notification/index.js';
import '@carbon/web-components/es/components/number-input/index.js';
import '@carbon/web-components/es/components/tabs/index.js';
import '@carbon/web-components/es/components/toggle/index.js';
import '@carbon/web-components/es/components/ui-shell/index.js';

import precisionSource from './demos/roundPrecision.ts?raw';
import integerSource from './demos/roundToIntegers.ts?raw';
import { query, type ToggleElement, type ValueElement } from './helpers/dom';
import { setEditorTheme, setupEditors } from './helpers/editor';
import { setupEmbed } from './helpers/embed';
import { setupIntegerPanel } from './integerPanel';
import { setupPrecisionPanel } from './precisionPanel';

import './styles.scss';

setupEditors();

// Theme
const themeToggle = query<ToggleElement>('#theme-toggle');

const setDark = (dark: boolean): void => {
  document.documentElement.dataset.carbonTheme = dark ? 'g100' : 'white';
  themeToggle.toggled = dark;
  setEditorTheme(dark);
};

themeToggle.addEventListener('cds-toggle-changed', event => {
  setDark((event as CustomEvent<{ checked: boolean }>).detail.checked);
});
setDark(globalThis.matchMedia('(prefers-color-scheme: dark)').matches);
setupEmbed(setDark);

// Tabs (`?tab=<id>` selects the initial tab)
const tabs = query<ValueElement>('#demo-tabs');
const panels = [...document.querySelectorAll<HTMLElement>('.demo-panel')];

const showPanel = (id: string): void => {
  for (const panel of panels) {
    panel.hidden = panel.id !== `panel-${id}`;
  }
};

tabs.addEventListener('cds-tabs-selected', event => {
  showPanel((event as CustomEvent<{ item: ValueElement }>).detail.item.value);
});

const requestedTab = new URLSearchParams(globalThis.location.search).get('tab');
if (requestedTab && panels.some(panel => panel.id === `panel-${requestedTab}`)) {
  tabs.value = requestedTab;
  showPanel(requestedTab);
}

// The source shown in each tab is the module that the tab runs.
query('#precision-source').textContent = precisionSource.trim();
query('#integer-source').textContent = integerSource.trim();

setupPrecisionPanel();
setupIntegerPanel();
