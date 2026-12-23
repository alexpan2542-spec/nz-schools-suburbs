const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/**
 * Make text safe to put inside an HTML string: escapeHtml("St Paul's") -> "St Paul&#39;s".
 *
 * JSX does this for you. Leaflet's divIcon takes a plain HTML *string*, so
 * text from the data (names, labels) must be escaped by hand, or a "<" or a
 * quote in the data could break the marker (or inject HTML).
 */
export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}
