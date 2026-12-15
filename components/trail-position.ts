/**
 * Which section the pawn is on. A section takes over when its top passes a line at about a third
 * of the screen. In the last screenful the line slides down to the bottom edge, so short sections
 * at the end are still visited one by one and the page end is always the last house.
 */
export function currentSection(tops: number[], scrollY: number, viewport: number, maxScroll: number): number {
  if (maxScroll <= 0 || scrollY <= 0) return 0;
  const span = Math.min(viewport, maxScroll);
  const nearEnd = Math.min(1, Math.max(0, 1 - (maxScroll - scrollY) / span));
  const line = scrollY + viewport * (0.35 + 0.65 * nearEnd);
  let i = 0;
  while (i + 1 < tops.length && tops[i + 1] <= line) i++;
  return i;
}
