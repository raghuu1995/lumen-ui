/** Whole days between two ISO timestamps. */
export function daysBetween(fromIso: string, toIso: string): number {
  const ms = Date.parse(toIso) - Date.parse(fromIso);
  return ms / (1000 * 60 * 60);
}
