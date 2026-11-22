/** Fired before the assistant or console opens, so only one overlay is ever on screen. */
export const CLOSE_OVERLAYS_EVENT = "portfolio:close-overlays";

export function closeOverlays(): void {
  window.dispatchEvent(new Event(CLOSE_OVERLAYS_EVENT));
}