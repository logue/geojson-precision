/**
 * Messages exchanged with the documentation site.
 * Keep in sync with `src-docs/components/DemoIframe.tsx`.
 */
type ResizeIframeMessage = { type: 'resize-iframe'; height: string };
type SetThemeMessage = { type: 'set-theme'; dark: boolean };

/** Whether the demo runs inside an iframe (embedded in the documentation site). */
export const isEmbedded = globalThis.self !== globalThis.top;

const isSetThemeMessage = (data: unknown): data is SetThemeMessage =>
  typeof data === 'object' &&
  data !== null &&
  (data as Partial<SetThemeMessage>).type === 'set-theme';

/**
 * When embedded, follow the parent page's theme and report the content height
 * so the parent can size the iframe. Does nothing when opened standalone.
 *
 * @param setDark - Called when the parent page changes its theme.
 */
export function setupEmbed(setDark: (dark: boolean) => void): void {
  if (!isEmbedded) return;

  document.documentElement.dataset.embedded = '';
  const { origin } = globalThis.location;

  const reportHeight = (): void => {
    const message: ResizeIframeMessage = {
      type: 'resize-iframe',
      // Not `scrollHeight`: it never gets smaller than the iframe itself.
      height: String(Math.ceil(document.body.getBoundingClientRect().height))
    };
    globalThis.parent.postMessage(message, origin);
  };

  globalThis.addEventListener('message', (event: MessageEvent<unknown>) => {
    if (event.origin === origin && isSetThemeMessage(event.data)) {
      setDark(event.data.dark);
      // The first report is lost if the demo loads before the parent page starts listening.
      reportHeight();
    }
  });

  new ResizeObserver(reportHeight).observe(document.body);
}
