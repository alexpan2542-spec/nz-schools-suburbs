import { ICON_SHAPES, type IconName } from "./iconShapes";

/**
 * An icon of the set as an SVG string, for places that need HTML text instead
 * of a React element: Leaflet's divIcon (the map markers). Same drawing as
 * <Icon>, in `currentColor`, so CSS colours it.
 *
 * The shapes are our own constants (iconShapes.ts), never user input, so the
 * string needs no escaping.
 */
export function iconSvg(name: IconName, strokeWidth = 1.75): string {
  const shape = ICON_SHAPES[name];
  const parts = [
    ...shape.paths.map((d) => `<path d="${d}"/>`),
    ...(shape.dashedPaths ?? []).map((d) => `<path d="${d}" stroke-dasharray="2.5 2.5"/>`),
    ...(shape.circles ?? []).map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`),
    ...(shape.dots ?? []).map(
      ([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`,
    ),
  ];
  return (
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}"` +
    ` stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${parts.join("")}</svg>`
  );
}
